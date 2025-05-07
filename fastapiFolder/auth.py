from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from fastapi import HTTPException, Depends
import jwt
from passlib.context import CryptContext
from pydantic import BaseModel
from tenfe.src.app.usuario.models import Usuario
# Authorization
from typing import Annotated
from fastapi import HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from fastapiFolder.database import get_db

# This is the configuration for generating token hash
SECRET_KEY = "67c82b6b6b49e47fff1a8b51915ad0daf262c4cb4a69795af9ac90f03ecae10b"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# DTO for token
class Token(BaseModel):
    access_token: str
    token_type: str

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Token creation
def create_access_token(data: dict, expires_delta: timedelta):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + expires_delta
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Authentication
def login_user(db: Session, dni: str, password: str):
    from tenfe.src.app.usuario.crud import get_usuario_dni
    user = get_usuario_dni(db, dni)
    if user and pwd_context.verify(password, user.CONTRASEÑA):
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
        data={"DNI": user.DNI, "ROL": user.ROL, "ID_USUARIO": user.ID_USUARIO}, expires_delta=access_token_expires) 

        return Token(access_token=access_token, token_type="bearer")

    raise HTTPException(status_code=401, detail="DNI o contraseña incorrectos")




oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

async def is_valid_user(
    db: Annotated[Session, Depends(get_db)],
    token: Annotated[str, Depends(oauth2_scheme)]
):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_info = payload
        if user_info.get('DNI') is None or user_info.get('ROL') is None:
            raise credentials_exception
    except jwt.InvalidTokenError:
        raise credentials_exception
    from tenfe.src.app.usuario.crud import get_usuario_dni
    user = get_usuario_dni(db, user_info.get('DNI'))
    if user is None:
        raise credentials_exception
    return user
    #return Usuario(**user.__dict__)

async def is_admin_user(
    current_user: Annotated[Usuario, Depends(is_valid_user)],
):
    if current_user.ROL != 1:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return current_user