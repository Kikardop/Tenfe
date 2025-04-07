from pydantic import BaseModel

# Modelos Pydantic para Estaciones
class EstacionBase(BaseModel):
    CIUDAD: str
    CODIGO_POSTAL: str

    class Config:
        orm_mode = True

class EstacionCreate(EstacionBase):
    pass

class EstacionResponse(EstacionBase):
    NOMBRE: str
