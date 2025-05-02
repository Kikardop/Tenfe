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


#Obtener historial
@app.get("/{user_id}/historial", response_model=HistorialResponse)
async def get_historial(user_id: int, db: Session = Depends(get_db)):
    historial = (
        db.query(Historial)
          .filter(Historial.ID_USUARIO == user_id)
          .first()
    )
    if not historial:
        raise HTTPException(status_code=404, detail="No hay historial para este usuario")
    return historial


#Eliminar historial - se llama en delete_user
@app.delete("/{user_id}/historial")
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
    
  