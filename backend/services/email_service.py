"""
Email notification service — sends formatted HTML emails via Gmail SMTP
when a new demo request arrives on the Seyam Infotech website.

Setup:
  1. Enable 2-step verification on your Google account.
  2. Generate an App Password at https://myaccount.google.com/apppasswords
  3. Add the values to your .env file (see .env.example).
"""

import logging
import smtplib
import ssl
from datetime import datetime
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from typing import Any

from config import settings

logger = logging.getLogger(__name__)


# ── HTML email template ────────────────────────────────────────────────────────

def _build_html(lead: dict[str, Any]) -> str:
    created_at = lead.get("created_at", datetime.utcnow().isoformat())
    try:
        dt = datetime.fromisoformat(created_at)
        formatted_date = dt.strftime("%d %b %Y, %I:%M %p UTC")
    except ValueError:
        formatted_date = created_at

    def row(label: str, value: str) -> str:
        return f"""
        <tr>
          <td style="padding:10px 16px;background:#f8fafc;color:#64748b;font-size:13px;
                     font-weight:600;width:160px;border-bottom:1px solid #e2e8f0;">{label}</td>
          <td style="padding:10px 16px;color:#0f172a;font-size:14px;
                     border-bottom:1px solid #e2e8f0;">{value or "—"}</td>
        </tr>"""

    return f"""<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>New Demo Request — Seyam Infotech</title></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:'Inter',Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 20px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0"
           style="background:#ffffff;border-radius:16px;overflow:hidden;
                  box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;">

      <!-- Header -->
      <tr>
        <td style="background:linear-gradient(135deg,#1e3a8a 0%,#2563eb 60%,#0891b2 100%);
                   padding:32px 40px;text-align:center;">
          <div style="display:inline-flex;align-items:center;gap:10px;">
            <div style="width:36px;height:36px;background:rgba(255,255,255,0.2);
                        border-radius:8px;display:inline-block;"></div>
            <span style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">
              Seyam<span style="color:#93c5fd;">Infotech</span>
            </span>
          </div>
          <div style="margin-top:16px;">
            <span style="background:rgba(255,255,255,0.15);color:#bfdbfe;
                         font-size:12px;font-weight:600;padding:4px 12px;
                         border-radius:20px;letter-spacing:1px;text-transform:uppercase;">
              New Demo Request
            </span>
          </div>
        </td>
      </tr>

      <!-- Alert banner -->
      <tr>
        <td style="background:#eff6ff;padding:16px 40px;border-bottom:1px solid #dbeafe;">
          <p style="margin:0;font-size:14px;color:#1d4ed8;font-weight:600;">
            You have a new lead — Reference ID:
            <span style="font-family:monospace;background:#dbeafe;padding:2px 8px;
                         border-radius:4px;">{lead.get("reference_id","")}</span>
          </p>
          <p style="margin:4px 0 0;font-size:12px;color:#3b82f6;">Submitted on {formatted_date}</p>
        </td>
      </tr>

      <!-- Contact details -->
      <tr>
        <td style="padding:32px 40px 8px;">
          <p style="margin:0 0 16px;font-size:16px;font-weight:700;color:#0f172a;">
            Contact Information
          </p>
          <table width="100%" cellpadding="0" cellspacing="0"
                 style="border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
            {row("Full Name", lead.get("fullName",""))}
            {row("Work Email", lead.get("email",""))}
            {row("Phone", lead.get("phone",""))}
            {row("Company", lead.get("company",""))}
            {row("Country", lead.get("country",""))}
            {row("Business Need", lead.get("need",""))}
          </table>
        </td>
      </tr>

      <!-- Message -->
      {"" if not lead.get("message") else f'''
      <tr>
        <td style="padding:24px 40px 8px;">
          <p style="margin:0 0 10px;font-size:14px;font-weight:700;color:#0f172a;">
            Business Requirements
          </p>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;
                      padding:16px;font-size:14px;color:#475569;line-height:1.7;">
            {lead.get("message","").replace(chr(10),"<br>")}
          </div>
        </td>
      </tr>'''}

      <!-- Quick actions -->
      <tr>
        <td style="padding:28px 40px 8px;">
          <p style="margin:0 0 12px;font-size:14px;font-weight:700;color:#0f172a;">
            Quick Actions
          </p>
          <table cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding-right:10px;">
                <a href="mailto:{lead.get('email','')}"
                   style="display:inline-block;background:#2563eb;color:#ffffff;
                          font-size:13px;font-weight:600;padding:10px 20px;
                          border-radius:8px;text-decoration:none;">
                  Reply via Email
                </a>
              </td>
              <td>
                <a href="https://wa.me/91{lead.get('phone','').replace(' ','').replace('+91','').replace('+','')}"
                   style="display:inline-block;background:#16a34a;color:#ffffff;
                          font-size:13px;font-weight:600;padding:10px 20px;
                          border-radius:8px;text-decoration:none;">
                  WhatsApp
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:28px 40px 32px;border-top:1px solid #e2e8f0;margin-top:24px;">
          <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.6;">
            This notification was generated automatically by the Seyam Infotech website contact form.<br>
            Head Office: Cuddalore, Tamil Nadu, India — 607804 &nbsp;|&nbsp;
            <a href="mailto:senthilv979@gmail.com"
               style="color:#2563eb;text-decoration:none;">senthilv979@gmail.com</a>
          </p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>"""


def _build_plain(lead: dict[str, Any]) -> str:
    return f"""New Demo Request — Seyam Infotech
Reference: {lead.get("reference_id","")}
Submitted: {lead.get("created_at","")}

--- Contact Details ---
Name    : {lead.get("fullName","")}
Email   : {lead.get("email","")}
Phone   : {lead.get("phone","")}
Company : {lead.get("company","")}
Country : {lead.get("country","")}
Need    : {lead.get("need","")}

--- Message ---
{lead.get("message","(none)")}

---
Seyam Infotech | Cuddalore, India | senthilv979@gmail.com
"""


# ── Send function ──────────────────────────────────────────────────────────────

def send_lead_notification(lead: dict[str, Any]) -> None:
    """
    Sends a formatted HTML email notification to the owner's inbox.
    Called as a FastAPI BackgroundTask — runs in a thread pool.
    """
    if not settings.smtp_user or not settings.smtp_password:
        logger.warning("SMTP credentials not configured — email notification skipped.")
        return

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = (
            f"[Seyam Infotech] New Demo Request from {lead.get('fullName','')} "
            f"— {lead.get('company','')} ({lead.get('country','')})"
        )
        msg["From"] = f"Seyam Infotech <{settings.smtp_user}>"
        msg["To"] = settings.notify_email

        msg.attach(MIMEText(_build_plain(lead), "plain"))
        msg.attach(MIMEText(_build_html(lead), "html"))

        context = ssl.create_default_context()
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port) as server:
            server.ehlo()
            server.starttls(context=context)
            server.login(settings.smtp_user, settings.smtp_password)
            server.sendmail(settings.smtp_user, settings.notify_email, msg.as_string())

        logger.info(
            "Email notification sent | ref=%s | to=%s",
            lead.get("reference_id"),
            settings.notify_email,
        )

    except Exception as exc:
        logger.error("Failed to send email notification: %s", exc, exc_info=True)
