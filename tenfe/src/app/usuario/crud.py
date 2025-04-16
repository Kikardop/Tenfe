from fastapi import FastAPI, HTTPException, Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.database import get_db
from tenfe.src.app.usuario.models import Usuario
from tenfe.src.app.historial.models import Historial
from tenfe.src.app.usuario.schemas import UsuarioCreate, UsuarioResponse, UsuarioBase, LoginRequest
from passlib.context import CryptContext
from typing import List
from datetime import date


#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 
app=FastAPI()
# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
#CRUD USUARIOS -------------------------------------------------------------------------------------------------------------------------------

router = APIRouter()

#Registro de usuarios

#Comprueba que los datos básicos son correctos
@router.post("/validar")
async def validar_datos_usuario(datos: UsuarioBase, db: Session = Depends(get_db)):
    if db.query(Usuario).filter(Usuario.EMAIL == datos.EMAIL).first():
        raise HTTPException(status_code=400, detail="El email ya está registrado.")
    
    if db.query(Usuario).filter(Usuario.DNI == datos.DNI).first():
        raise HTTPException(status_code=400, detail="El DNI ya está registrado.")
    
    hoy = date.today()
    edad_minima = hoy.replace(year=hoy.year - 18)
    if datos.FECHA_NACIMIENTO > edad_minima:
        raise HTTPException(status_code=400, detail="Debes ser mayor de edad para registrarte.")
    
    return {"message": "Datos válidos"}


#Añade los datos comprobados y la contraseña
@router.post("/", response_model=UsuarioResponse)
async def create_usuario(user: UsuarioCreate, db: Session = Depends(get_db)):
    db_user_email = db.query(Usuario).filter(Usuario.EMAIL == user.EMAIL).first()
    if db_user_email:
        raise HTTPException(status_code=400, detail="El email ya está registrado.")

    db_user_dni = db.query(Usuario).filter(Usuario.DNI == user.DNI).first()
    if db_user_dni:
        raise HTTPException(status_code=400, detail="El DNI ya está registrado.")
    
    hashed_password = pwd_context.hash(user.CONTRASEÑA)
    db_user = Usuario(
        DNI=user.DNI,
        EMAIL=user.EMAIL,
        CONTRASEÑA=hashed_password,
        TELEFONO=user.TELEFONO,
        NOMBRE=user.NOMBRE,
        APELLIDOS=user.APELLIDOS,
        FECHA_NACIMIENTO=user.FECHA_NACIMIENTO,
        PAIS=user.PAIS,
        CODIGO_POSTAL=user.CODIGO_POSTAL
    )
    try:        
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "Error al registrar usuario:": 400}

#Obtener id usuario - Comrpueba usuario
@app.get("/usuarios/{user_id}", response_model=List[UsuarioResponse])
async def get_usuario(user_id: int, db: Session = Depends(get_db)):
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")    
    return db_user

#Inicio de sesión - Comprueba usuario y contraseña
@router.post("/login")
async def get_login(login_data: LoginRequest, db: Session = Depends(get_db)):
    db_user = db.query(Usuario).filter(Usuario.DNI == login_data.DNI).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")    
    
    # Verifica la contraseña
    if not pwd_context.verify(login_data.CONTRASEÑA, db_user.CONTRASEÑA):
        raise HTTPException(status_code=401, detail="Contraseña incorrecta")
    
    return {"mensaje": "Inicio de sesión correcto", "usuario": db_user.ID_USUARIO}
    
#Editar perfil de usuario
@app.put("/usuarios/{user_id}", response_model=UsuarioResponse)
async def update_usuario(user_id: int, user: UsuarioCreate, db: Session = Depends(get_db)):
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    db_user.DNI = user.DNI
    db_user.EMAIL = user.EMAIL
    db_user.CONTRASEÑA = pwd_context.hash(user.CONTRASEÑA)
    db_user.TELEFONO = user.TELEFONO
    db_user.NOMBRE = user.NOMBRE
    db_user.APELLIDOS = user.APELLIDOS
    db_user.FECHA_NACIMIENTO = user.FECHA_NACIMIENTO
    db_user.PAIS = user.PAIS
    db_user.CODIGO_POSTAL = user.CODIGO_POSTAL

    try:
        db.commit()
        db.refresh(db_user)
        return db_user
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
        
#Eliminar perfil de usuario
@app.delete("/usuarios/{user_id}")
async def delete_usuario(user_id: int, db: Session = Depends(get_db)):
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    try:
        db_historial = db.query(Historial).filter(Historial.ID_USUARIO == user_id).all()
        for historial in db_historial:
            db.delete(historial)

        db.delete(db_user)
        db.commit()
        return {"message": f"Usuario con ID {user_id} eliminado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}


