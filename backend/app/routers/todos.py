import logging
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from ..auth import get_current_user
from ..database import get_db
from ..models import Todo, User
from ..schemas import TodoCreate, TodoResponse, TodoUpdate
from ..utils.errors import handle_db_failure, raise_with_reference

router = APIRouter(prefix="/api/todos", tags=["todos"])
logger = logging.getLogger(__name__)


@router.get("", response_model=List[TodoResponse])
def get_todos(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all todos for the current user"""
    try:
        todos = (
            db.query(Todo)
            .filter(Todo.user_id == current_user.id)
            .offset(skip)
            .limit(limit)
            .all()
        )
        return todos
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to fetch todos for the current user",
            exc=exc,
        )


@router.post("", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
def create_todo(
    todo_data: TodoCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new todo"""
    try:
        new_todo = Todo(
            title=todo_data.title,
            description=todo_data.description,
            user_id=current_user.id,
        )
        db.add(new_todo)
        db.commit()
        db.refresh(new_todo)
        return new_todo
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to create todo",
            exc=exc,
        )


@router.put("/{todo_id}", response_model=TodoResponse)
def update_todo(
    todo_id: int,
    todo_data: TodoUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a todo"""
    try:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to load todo for update",
            exc=exc,
        )

    if not todo:
        raise_with_reference(
            detail="Todo not found",
            status_code=status.HTTP_404_NOT_FOUND,
            logger=logger,
        )

    if todo_data.title is not None:
        todo.title = todo_data.title
    if todo_data.description is not None:
        todo.description = todo_data.description
    if todo_data.completed is not None:
        todo.completed = todo_data.completed

    try:
        db.commit()
        db.refresh(todo)
        return todo
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to persist todo updates",
            exc=exc,
        )


@router.patch("/{todo_id}/toggle", response_model=TodoResponse)
def toggle_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Toggle todo completion status"""
    try:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to load todo for toggle",
            exc=exc,
        )

    if not todo:
        raise_with_reference(
            detail="Todo not found",
            status_code=status.HTTP_404_NOT_FOUND,
            logger=logger,
        )

    todo.completed = not todo.completed

    try:
        db.commit()
        db.refresh(todo)
        return todo
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to update todo status",
            exc=exc,
        )


@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a todo"""
    try:
        todo = (
            db.query(Todo)
            .filter(Todo.id == todo_id, Todo.user_id == current_user.id)
            .first()
        )
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to load todo for deletion",
            exc=exc,
        )

    if not todo:
        raise_with_reference(
            detail="Todo not found",
            status_code=status.HTTP_404_NOT_FOUND,
            logger=logger,
        )

    try:
        db.delete(todo)
        db.commit()
    except SQLAlchemyError as exc:
        handle_db_failure(
            db=db,
            logger=logger,
            detail="Failed to delete todo",
            exc=exc,
        )
    return None


