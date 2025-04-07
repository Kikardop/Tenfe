from typing import List
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.database import get_db
from models import Administrador
from schemas import AdministradorCreate, AdministradorResponse

#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 
app=FastAPI()
# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
#CRUD ADMINISTRADORES -------------------------------------------------------------------------------------------------------------------------------

#Crear Administrador
@app.post("/administradores/", response_model=AdministradorResponse)
async def create_administrador(admin: AdministradorCreate, db: Session = Depends(get_db)):
    
    admin_mail= db.query(Administrador).filter(Administrador.EMAIL==admin.EMAIL).first
    if(admin_mail):
        raise HTTPException(status_code=400, detail="El email ya está registrado.")

    hashed_password = pwd_context.hash(admin.CONTRASEÑA)
    db_admin = Administrador(
        DNI=admin.DNI,
        EMAIL=admin.EMAIL,
        CONTRASEÑA=hashed_password,
        TELEFONO=admin.TELEFONO,
        NOMBRE=admin.NOMBRE,
        APELLIDOS=admin.APELLIDOS,
        FECHA_NACIMIENTO=admin.FECHA_NACIMIENTO,
        PAIS=admin.PAIS,
        CODIGO_POSTAL=admin.CODIGO_POSTAL
    )
    try:
        db.add(db_admin)
        db.commit()
        db.refresh(db_admin)
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
    

#Inicio sesion (Admin)
@app.get("/administradores/{admin_id}", response_model=List[AdministradorResponse])
async def get_administrador(admin_id: int, db: Session = Depends(get_db)):
    db_admin = db.query(Administrador).filter(Administrador.ID_ADMIN == admin_id).first()
    if not db_admin:
        raise HTTPException(status_code=404, detail="Administrador no encontrado")    
    return db_admin


