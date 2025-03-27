from datetime import date
from pydantic import BaseModel

#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

# Modelos Pydantic para Viajes
class ViajeBase(BaseModel):
    ORIGEN: int
    DESTINO: int
    HORA: str
    FECHA: date
    PRECIO: float
    MATRICULA_TREN: str
    RETRASO: int

    class Config:
        orm_mode = True

class ViajeCreate(ViajeBase):
    pass

class ViajeResponse(ViajeBase):
    ID_VIAJE: int
