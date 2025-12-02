import logging
from typing import Optional
from uuid import uuid4

from fastapi import HTTPException, status
from sqlalchemy.orm import Session


def _reference() -> str:
    """Generate a short correlation id for tracing errors."""
    return uuid4().hex[:8]


def raise_with_reference(
    *,
    detail: str,
    status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR,
    logger: Optional[logging.Logger] = None,
    exc: Optional[Exception] = None,
) -> None:
    """
    Raise an HTTPException that includes a short reference id.

    The reference id is logged so backend logs can be correlated with client-side errors.
    """
    reference = _reference()
    message = f"{detail} (ref: {reference})"

    if logger:
        log_message = f"{detail} | ref={reference}"
        if exc:
            logger.exception(log_message, exc_info=exc)
        else:
            logger.warning(log_message)

    raise HTTPException(status_code=status_code, detail=message)


def handle_db_failure(
    *,
    db: Session,
    logger: logging.Logger,
    detail: str = "Unexpected database error",
    exc: Optional[Exception] = None,
) -> None:
    """Rollback the current transaction and raise an HTTPException with a reference id."""
    if db:
        db.rollback()
    raise_with_reference(detail=detail, logger=logger, exc=exc)

