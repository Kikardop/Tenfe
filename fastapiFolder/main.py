from typing import List
from datetime import date
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
from typing import Optional
from pydantic import BaseModel, EmailStr
from datetime import date
from sqlalchemy.orm import Session
from fastapiFolder.database import *

# Authentication
from fastapiFolder.auth import login_user, Token
from fastapi.security import OAuth2PasswordRequestForm 


#Para probar poner: uvicorn fastapiFolder.main:app --reload
#fastapiFolder.main es la ruta en el proyecto de este archivo main.py y app es el inicializador de fastapi que está mas abajo


app = FastAPI(docs_url="/docs", redoc_url="/redoc")


# Habilitar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"}


@app.post("/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    return login_user(db, form_data.username, form_data.password)

# Incluir las rutas del CRUD
import tenfe.src.app.usuario.crud
import tenfe.src.app.viaje.crud
import tenfe.src.app.billete.crud
import tenfe.src.app.estacion.crud
import tenfe.src.app.tren.crud
import tenfe.src.app.administrador.crud