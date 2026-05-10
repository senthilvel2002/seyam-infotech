import uuid
import logging
from datetime import datetime
from fastapi import APIRouter, BackgroundTasks
from models.contact import ContactRequest, ContactResponse
from services.email_service import send_lead_notification

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["contact"])

# In-memory lead store — swap for PostgreSQL/MongoDB in production
leads: list[dict] = []


def _process_lead(data: dict) -> None:
    """Store lead and dispatch email notification — runs in background thread."""
    leads.append(data)
    logger.info(
        "New demo request | ref=%s | name=%s | email=%s | company=%s | need=%s",
        data["reference_id"],
        data["fullName"],
        data["email"],
        data["company"],
        data["need"],
    )
    # Send email notification to owner
    send_lead_notification(data)


@router.post("/contact", response_model=ContactResponse)
async def submit_contact(payload: ContactRequest, background_tasks: BackgroundTasks):
    """
    Receive a demo request from the website contact form,
    store the lead, and notify the owner via email.
    """
    reference_id = (
        f"SI-{datetime.utcnow().strftime('%Y%m%d')}-{uuid.uuid4().hex[:8].upper()}"
    )

    lead_data = {
        **payload.model_dump(),
        "reference_id": reference_id,
        "created_at": datetime.utcnow().isoformat(),
    }

    background_tasks.add_task(_process_lead, lead_data)

    return ContactResponse(
        success=True,
        message=(
            "Thank you! We've received your demo request. "
            "Our team will contact you within 24 hours."
        ),
        reference_id=reference_id,
    )


@router.get("/leads", tags=["admin"])
async def get_leads():
    """Return all captured leads (admin — restrict in production)."""
    return {"total": len(leads), "leads": leads}
