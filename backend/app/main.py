from typing import List
from datetime import date
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
from typing import Optional
from pydantic import BaseModel, EmailStr
from datetime import date
from sqlalchemy.orm import Session
from backend.app.database import *
from fastapi.staticfiles import StaticFiles 




#Para probar poner: uvicorn fastapiFolder.main:app --reload
#fastapiFolder.main es la ruta en el proyecto de este archivo main.py y app es el inicializador de fastapi que está mas abajo


app = FastAPI()
app.mount("/public", StaticFiles(directory="backend/public"), name="public" )

# Habilitar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir las rutas del CRUD
import backend.app.billete.crud
import backend.app.viaje.crud
import backend.app.estacion.crud
import backend.app.tren.crud
import backend.app.usuario.crud 
import backend.app.usuario.schemas as user_schemas
from backend.app.usuario import crud as user_crud


@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"}

# Authentication
from backend.app.auth import login_user, Token, is_admin_user, is_valid_user
from fastapi.security import OAuth2PasswordRequestForm


@app.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    return login_user(db, form_data.username, form_data.password)


@app.get("/usuarios/", response_model=List[user_schemas.UsuarioBase])
async def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db),_:
    user_schemas.UsuarioBase = Depends(is_admin_user)):
    return user_crud.get_usuario(skip,db)

@app.get("/usuarios/{user_id}", response_model=user_schemas.UsuarioBase)
def read_user(user_id: int, db: Session = Depends(get_db),
    current_user: user_schemas.UsuarioBase = Depends(is_valid_user)):
    if current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Forbidden")
    return user_crud.get_usuario(user_id, db)

@app.get("/me", response_model=user_schemas.UsuarioResponse)
async def read_current_user(current_user: user_schemas.UsuarioBase = Depends(is_valid_user)):
    return current_user
