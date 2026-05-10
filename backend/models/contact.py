from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from enum import Enum


class BusinessNeed(str, Enum):
    ERP = "ERP"
    CRM = "CRM"
    HCM = "HCM"
    AI_ANALYTICS = "AI Analytics"
    POS = "POS"
    OTHERS = "Others"


class ContactRequest(BaseModel):
    fullName: str
    email: EmailStr
    phone: str
    company: str
    need: str
    country: str
    message: Optional[str] = ""

    @field_validator("fullName", "company", "phone", "country")
    @classmethod
    def not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Field cannot be empty")
        return v.strip()

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        digits = "".join(c for c in v if c.isdigit())
        if len(digits) < 7:
            raise ValueError("Please provide a valid phone number")
        return v.strip()


class ContactResponse(BaseModel):
    success: bool
    message: str
    reference_id: Optional[str] = None
