from typing import List
from fastapi import FastAPI, Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from app.auth import is_admin_user, is_valid_user
from app.database import get_db
from app.estacion.models import  Estacion
from app.estacion.schemas import EstacionCreate, EstacionResponse
from app.usuario.schemas import UsuarioBase



#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 
def init_app(app):
        #Añadir estaciones
    @app.post("/estaciones/", response_model=EstacionResponse)
    async def create_estacion(estacion: EstacionCreate, db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_admin_user)):
        db_estacion = Estacion(**estacion.dict())
        try:
            db.add(db_estacion)
            db.commit()
            db.refresh(db_estacion)
        except sqlalchemy.exc.SQLAlchemyError as e:
            db.rollback()
            return {"error": str(e), "status_code": 400}
        
    
    @app.get("/estaciones/", response_model=List[EstacionResponse])
    async def get_estaciones(db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_valid_user)):
        return db.query(Estacion).all()
    
