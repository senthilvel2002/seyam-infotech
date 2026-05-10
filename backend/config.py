"""
Application configuration — reads from environment variables / .env file.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # SMTP (Gmail recommended — use App Password, not your normal password)
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_user: str = ""          # your Gmail address
    smtp_password: str = ""      # Gmail App Password

    # Who receives the lead notification
    notify_email: str = "senthilv979@gmail.com"

    # App
    environment: str = "development"
    app_name: str = "Seyam Infotech API"


settings = Settings()
