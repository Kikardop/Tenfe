
from fastapi import FastAPI, HTTPException, Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.main import app
from fastapiFolder.database import get_db
from tenfe.src.app.billete.models import  Billete
from tenfe.src.app.billete.schemas import BilleteCreate, BilleteResponse
from tenfe.src.app.viaje.models import Viaje
from tenfe.src.app.usuario.models import Usuario
from tenfe.src.app.historial.models import Historial



#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 

#CRUD BILLETES -------------------------------------------------------------------------------------------------------------------------------

@app.post("/billetes", response_model=BilleteResponse)
async def create_billete(billete: BilleteCreate, db: Session = Depends(get_db)):
    if not db.query(Viaje).filter(Viaje.ID_VIAJE == billete.ID_VIAJE).first():
        raise HTTPException(status_code=404, detail="Viaje no encontrado")
    if not db.query(Usuario).filter(Usuario.ID_USUARIO == billete.ID_USUARIO).first():
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    historial = db.query(Historial)\
             .filter(Historial.ID_USUARIO == billete.ID_USUARIO)\
             .first()
    if not historial:
        raise HTTPException(404, "No hay historial para este usuario")
    
    db_billete = Billete(
        ID_USUARIO   = billete.ID_USUARIO,
        ID_VIAJE     = billete.ID_VIAJE,
        ID_HISTORIAL = historial.ID_HISTORIAL,
        VAGON        = billete.VAGON,
        ASIENTO      = billete.ASIENTO,
        ESTADO       = billete.ESTADO,
    )

    try:
        db.add(db_billete)
        db.commit()
        db.refresh(db_billete)

        return db_billete
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))


@app.put("/billetes/{billete_id}", response_model=BilleteResponse)
async def update_billete(billete_id: int, new_id_viaje: int, db: Session = Depends(get_db)):
    db_billete = db.query(Billete).filter(Billete.ID_BILLETE == billete_id).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    db_viaje_actual = db.query(Viaje).filter(Viaje.ID_VIAJE == db_billete.ID_VIAJE).first()
    if not db_viaje_actual:
        raise HTTPException(status_code=404, detail="El viaje actual no existe.")
    
    db_viaje_nuevo = db.query(Viaje).filter(Viaje.ID_VIAJE == new_id_viaje).first()
    if not db_viaje_nuevo:
        raise HTTPException(status_code=404, detail="El nuevo viaje no existe.")
    

    db_billete.ID_VIAJE = new_id_viaje
    try:
        db.commit()
        db.refresh(db_billete)
        return db_billete
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}

@app.delete("/billetes/{billete_id}")
async def eliminar_billete(billete_id: int, db: Session = Depends(get_db)):
    db_billete = db.query(Billete).filter(Billete.ID_BILLETE == billete_id).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    try:
        db.delete(db_billete)
        db.commit()
        return {"message": f"Billete con ID {billete_id} eliminado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
    
@app.delete("/billetes/{billete_id}")
async def cancelar_billete(billete_id: int, db: Session = Depends(get_db)):
    db_billete = db.query(Billete).filter(Billete.ID_BILLETE == billete_id).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    db_billete.ESTADO = "CANCELADO"
    try:
        db.commit()
        return {"message": f"Billete con ID {billete_id} cancelado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}

@app.get("/billetes/{billete_id}", response_model=BilleteResponse)
async def get_billete(billete_id: int, db: Session = Depends(get_db)):
    db_billete = db.query(Billete).filter(Billete.ID_BILLETE == billete_id).first()
    if not db_billete:
        raise HTTPException(status_code=404, detail="Billete no encontrado")
    return db_billete