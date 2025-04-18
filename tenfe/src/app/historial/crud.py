from typing import List
from fastapi import FastAPI, HTTPException, Depends
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.database import get_db
from models import Historial
from schemas import HistorialCreate, HistorialResponse
from tenfe.src.app.usuario.models import Usuario
#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 
app = FastAPI()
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
@app.get("/historiales/{user_id}", response_model=List[HistorialResponse])
async def get_historial(user_id: int, db: Session = Depends(get_db)):
    historial = db.query(Historial).filter(Historial.ID_USUARIO == user_id).all()
    if not historial:
        raise HTTPException(status_code=404, detail="No hay historial para este usuario")
    return historial



# Añadir billete al historial - se llama en create_billete
@app.post("/historiales/{user_id}/billete/", response_model=HistorialResponse)
async def add_billete(user_id: int, historial: HistorialCreate, db: Session = Depends(get_db)):
    db_historial = Historial(
        ID_USUARIO=user_id,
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

#Eliminar historial - se llama en delete_user
@app.delete("/historiales/{user_id}")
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
    
  