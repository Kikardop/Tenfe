from datetime import date
from pydantic import BaseModel, EmailStr

#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

class UsuarioBase(BaseModel):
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

class UsuarioCreate(UsuarioBase):
    CONTRASEÑA: str 

class UsuarioResponse(UsuarioBase):
    ID_USUARIO: int
