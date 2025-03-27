from datetime import date
from pydantic import BaseModel, EmailStr
#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

class AdministradorBase(BaseModel):
    EMAIL: EmailStr  
    NOMBRE: str
    APELLIDOS: str
    DNI: str
    TELEFONO: str
    FECHA_NACIMIENTO: date
    PAIS: str
    CODIGO_POSTAL: str

    class Config:
        orm_mode = True

class AdministradorCreate(AdministradorBase):
    CONTRASEÑA: str

class AdministradorResponse(AdministradorBase):
    ID_ADMIN: int
