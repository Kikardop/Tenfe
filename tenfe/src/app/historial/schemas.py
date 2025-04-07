from pydantic import BaseModel


# Modelos Pydantic para Historial
class HistorialBase(BaseModel):
    ID_USUARIO: int
    ID_BILLETE: int

    class Config:
        orm_mode = True

class HistorialCreate(HistorialBase):
    pass

class HistorialResponse(HistorialBase):
    ID_HISTORIAL: int

