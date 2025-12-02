import logging

from fastapi import APIRouter, Depends, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from ..auth import get_current_user
from ..database import get_db
from ..models import User
from ..schemas import UserResponse
from ..utils.errors import handle_db_failure, raise_with_reference

router = APIRouter(prefix="/api/users", tags=["users"])
logger = logging.getLogger(__name__)


@router.get("/me", response_model=UserResponse)
def get_current_user_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get current user profile"""
    try:
        user = db.query(User).filter(User.id == current_user.id).first()
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to fetch current user profile",
            exc=exc,
        )

    if not user:
        raise_with_reference(
            detail="Authenticated user not found",
            status_code=status.HTTP_404_NOT_FOUND,
            logger=logger,
        )
    return user


