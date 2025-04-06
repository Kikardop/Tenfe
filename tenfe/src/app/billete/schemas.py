from pydantic import BaseModel
#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

# Modelos Pydantic para Billetes 
class BilleteBase(BaseModel):
    ID_USUARIO: int
    ID_VIAJE: int
    VAGON: int
    ASIENTO: int
    ESTADO: str  # disponible, reservado, cancelado

    class Config:
        orm_mode = True

class BilleteCreate(BilleteBase):
    pass

class BilleteResponse(BilleteBase):
    ID_BILLETE: int
