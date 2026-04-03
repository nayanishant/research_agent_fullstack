from pydantic import BaseModel, Field
from datetime import datetime
from typing import List
from uuid import uuid4


class ChatItem(BaseModel):
    user_query: str
    answer: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ChatsSchema(BaseModel):
    uuid: str
    user_id: str
    first_user_query: str
    chats: List[ChatItem] = Field(default_factory=list)
    sources: List[str] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=datetime.utcnow)