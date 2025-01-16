
import os
import jwt
from typing import Optional
from fastapi import Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from bloodlink_api.persistance.database import get_db

from ..internal.entities.token import Token

class JWTBearer(HTTPBearer):
    def __init__(self, auto_error: bool = True, db: AsyncSession = Depends(get_db)): 
        super(JWTBearer, self).__init__(auto_error=auto_error) 
        self.db = db

    async def __call__(self, request: Request) -> Optional[str]:
        credentials: HTTPAuthorizationCredentials = await super(JWTBearer, self).__call__(request)
        if credentials:
            if not credentials.scheme == "Bearer":
                raise HTTPException(status_code=403, detail="Invalid authentication scheme.")
            token = credentials.credentials
            if not self.verify_jwt(token):
                raise HTTPException(status_code=403, detail="Invalid token or expired token.")
            return token
        else:
            raise HTTPException(status_code=403, detail="Invalid authorization code.")
        
    def decodeJWT(self, jwtoken: str):
        try:
            payload = jwt.decode(jwtoken,os.getenv("ACCESS_SECRET_KEY"), os.getenv("ALGORITHM"),)
            return payload
        except jwt.InvalidTokenError:
            return None

    def verify_jwt(self, jwtoken: str) -> bool:
        try:
            payload = self.decodeJWT(jwtoken)
            return True
        except jwt.ExpiredSignatureError:
            return False
        except jwt.JWTError:
            return False
    
    async def get_token(self, token: str):
        token = await self.db.query(Token).filter(Token.token == token).first()
        return token
