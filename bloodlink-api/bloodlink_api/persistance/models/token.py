from sqlalchemy import Column, String, Integer
from ..database import Base, BaseModelMixin

class Token(Base, BaseModelMixin):
    __tablename__ = "tokens"

    id = Column(Integer, primary_key=True, index=True)
    token = Column(String, index=True)
    user_id = Column(Integer)