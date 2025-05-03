
from typing import Literal
from uuid import uuid4
from fastapi import FastAPI, HTTPException, Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.main import app
from fastapiFolder.database import get_db
from tenfe.src.app.billete.models import  Billete
from tenfe.src.app.billete.schemas import BilleteCreate, BilleteResponse
from tenfe.src.app.viaje.models import Viaje
from tenfe.src.app.usuario.models import Usuario




#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 

#CRUD BILLETES -------------------------------------------------------------------------------------------------------------------------------

@app.post("/billetes", response_model=BilleteResponse)
async def create_billete(billete: BilleteCreate, db: Session = Depends(get_db)):
    if not db.query(Viaje).filter(Viaje.ID_VIAJE == billete.ID_VIAJE).first():
        raise HTTPException(status_code=404, detail="Viaje no encontrado")
    if not db.query(Usuario).filter(Usuario.ID_USUARIO == billete.ID_USUARIO).first():
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    db_billete = Billete(
        ID_TICKET=str(uuid4()),
        ID_USUARIO=billete.ID_USUARIO,
        ID_VIAJE=billete.ID_VIAJE,
        VAGON=billete.VAGON,
        ASIENTO=billete.ASIENTO,
        PRECIO_PAGADO=billete.PRECIO_PAGADO,
        ESTADO=billete.ESTADO
    )

    try:
        db.add(db_billete)
        db.commit()
        db.refresh(db_billete)

        return db_billete
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))


@app.put("/billetes/{id_ticket}/estado", response_model=BilleteResponse)
async def update_billete_estado(id_ticket: str, estado: Literal['CONFIRMADO', 'CANCELADO', 'DEVUELTO'], db: Session = Depends(get_db)):
    
    db_billete = db.query(Billete).filter(Billete.ID_TICKET == id_ticket).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    db_billete.ESTADO = estado

    try:
        db.commit()
        db.refresh(db_billete)
        return db_billete
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
    

@app.delete("/billetes/{id_ticket}")
async def delete_billete(id_ticket: str, db: Session = Depends(get_db)):
   
    db_billete = db.query(Billete).filter(Billete.ID_TICKET == id_ticket).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    
    try:
        db.delete(db_billete)
        db.commit()
        return {"message": f"Billete con ID {id_ticket} eliminado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}



@app.get("/billetes/{id_ticket}", response_model=BilleteResponse)
async def get_billete(id_ticket: str, db: Session = Depends(get_db)):
    db_billete = db.query(Billete).filter(Billete.ID_TICKET == id_ticket).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    return db_billete
    

@app.get("/billetes/usuarios/{id_usuario}", response_model=list[BilleteResponse])
async def get_billetes_usuario(id_usuario: int, db: Session = Depends(get_db)):
    db_billetes = db.query(Billete).filter(Billete.ID_USUARIO == id_usuario).all()
    if not db_billetes:
        raise HTTPException(status_code=404, detail="No se encontraron billetes para este usuario")
    return db_billetes
    
