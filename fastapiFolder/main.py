from typing import List
from datetime import date
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
from typing import Optional
from pydantic import BaseModel, EmailStr
from datetime import date
from sqlalchemy.orm import Session
from .database import *

#Para probar poner: uvicorn fastapiFolder.main:app --reload
#fastapiFolder.main es la ruta en el proyecto de este archivo main.py y app es el inicializador de fastapi que está mas abajo


app = FastAPI(docs_url="/doc")

@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"} #Primera seccion que sale en fastapi para probar simplemente
