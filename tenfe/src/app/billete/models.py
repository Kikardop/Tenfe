from sqlalchemy import Column, Integer, ForeignKey, String
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
from tenfe.src.app.viaje.models import Viaje

#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Billete(Base):
    __tablename__ = "BILLETE"

    ID_BILLETE = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_VIAJE = Column(Integer, ForeignKey("VIAJE.ID_VIAJE"), nullable=False)
    VAGON = Column(Integer, nullable=False)
    ASIENTO = Column(Integer, nullable=False)
    ESTADO = Column(String(15), nullable=False)  # disponible, reservado, cancelado


#Fuera de la clase para que no de error de referencia circular    
Billete.viaje = relationship("Viaje", back_populates="billete")
Billete.usuario = relationship("Usuario", back_populates="billete")     
Billete.historial = relationship("Historial", back_populates="billete")