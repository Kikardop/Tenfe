from typing import List
from fastapi import FastAPI, HTTPException, Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.main import app
from fastapiFolder.database import get_db
from tenfe.src.app.historial.models import Historial
from tenfe.src.app.historial.schemas import HistorialCreate, HistorialResponse
from tenfe.src.app.usuario.models import Usuario
from tenfe.src.app.billete.schemas import BilleteResponse

#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 

#CREO QUE ESTÁ MAL IMPLEMENTADO LA RELACION ENTRE HISTORIAL, USUARIO Y BILLETE A LA HORA DE GUARDAR LOS DATOS EN LA BASE DE DATOS

#CRUD HISTORIAL -------------------------------------------------------------------------------------------------------------------------------

#Crear historial - se llama en create_user
@app.post("/historiales/", response_model=HistorialResponse)
async def create_historial(historial: HistorialCreate, db: Session = Depends(get_db)):
    db_historial = Historial(
        ID_USUARIO=historial.ID_USUARIO,
        ID_BILLETE=historial.ID_BILLETE
    )
    try:
        db.add(db_historial)
        db.commit()
        db.refresh(db_historial)
        return db_historial
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}

#Obtener historial
@app.get("/historiales/{user_id}", response_model=HistorialResponse)
async def get_historial(user_id: int, db: Session = Depends(get_db)):
    historial = (
        db.query(Historial)
          .filter(Historial.ID_USUARIO == user_id)
          .first()
    )
    if not historial:
        raise HTTPException(status_code=404, detail="No hay historial para este usuario")
    return historial

#Obtener los billetes del historial
@app.get("/historiales/{user_id}/billetes", response_model=List[BilleteResponse])
async def get_billetes(user_id: int, db: Session = Depends(get_db)):
    # obtenemos solo los billetes del historial
    billetes = (
        db.query(Billete)
          .join(Historial, Historial.ID_HISTORIAL == Billete.ID_HISTORIAL)
          .filter(Historial.ID_USUARIO == user_id)
          .all()
    )
    if not billetes:
        raise HTTPException(404, "No hay historial para este usuario")
    return billetes


# Añadir billete al historial - se llama en create_billete
@app.post("/historiales/{user_id}", response_model=HistorialResponse)
async def add_billete(
    user_id: int,
    historial: HistorialCreate,  
    db: Session = Depends(get_db)
):
    db_historial = Historial(ID_USUARIO=user_id, ID_BILLETE=historial.ID_BILLETE)
    try:
        db.add(db_historial)
        db.commit()
        db.refresh(db_historial)
        return db_historial
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(status_code=500, detail="Error al añadir al historial: " + str(e))

#Eliminar historial - se llama en delete_user
@app.delete("/historiales/{user_id}/")
async def delete_historial(user_id: int, db: Session = Depends(get_db)): 
    if not db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first():
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    try:
        db.query(Historial).filter(Historial.ID_USUARIO == user_id).delete()
        db.commit()
        return {"message": "Historial eliminado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
    
  