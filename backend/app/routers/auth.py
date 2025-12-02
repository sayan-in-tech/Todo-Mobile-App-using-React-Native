import logging
from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from ..auth import create_access_token, get_password_hash, verify_password
from ..database import get_db
from ..models import User
from ..schemas import Token, UserCreate, UserResponse
from ..utils.errors import handle_db_failure, raise_with_reference

router = APIRouter(prefix="/api/auth", tags=["auth"])
logger = logging.getLogger(__name__)


@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    try:
        existing_user = db.query(User).filter(User.email == user_data.email).first()
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to check existing users during signup",
            exc=exc,
        )

    if existing_user:
        raise_with_reference(
            detail="Email already registered",
            status_code=status.HTTP_400_BAD_REQUEST,
            logger=logger,
        )

    try:
        hashed_password = get_password_hash(user_data.password)
        new_user = User(
            email=user_data.email,
            hashed_password=hashed_password,
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        logger.info("User created successfully | user_id=%s", new_user.id)
        return new_user
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to persist new user",
            exc=exc,
        )


@router.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Login user and return JWT token"""
    try:
        user = db.query(User).filter(User.email == form_data.username).first()
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to fetch user during login",
            exc=exc,
        )

    if not user or not verify_password(form_data.password, user.hashed_password):
        logger.warning("Invalid login attempt | email=%s", form_data.username)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token_expires = timedelta(minutes=1440)  # 24 hours
    # JWT spec expects subject to be a string, so we cast the id to str
    access_token = create_access_token(
        data={"sub": str(user.id)}, expires_delta=access_token_expires
    )
    logger.info("User logged in | user_id=%s", user.id)

    return {"access_token": access_token, "token_type": "bearer"}


