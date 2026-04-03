from pydantic import BaseModel, EmailStr, Field
from datetime import datetime


class UserSchema(BaseModel):
    email: EmailStr
    name: str = Field(min_length=2, max_length=50)
    daily_limit: int = Field(default=2)
    usage_today: int = Field(default=0)
    last_reset_at: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)