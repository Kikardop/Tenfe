from sqlalchemy import Column, Integer, ForeignKey, String
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base

#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Billete(Base):
    __tablename__ = "BILLETE" 

    ID_BILLETE   = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO   = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_VIAJE     = Column(Integer, ForeignKey("VIAJE.ID_VIAJE"), nullable=False)
    ID_HISTORIAL = Column(Integer, ForeignKey("HISTORIAL.ID_HISTORIAL"), nullable=True)
    VAGON        = Column(Integer, nullable=False)
    ASIENTO      = Column(Integer, nullable=False)
    ESTADO       = Column(String(20), nullable=False)

    usuario      = relationship("Usuario", back_populates="billete")
    viaje        = relationship("Viaje",   back_populates="billete")
    historial    = relationship("Historial", back_populates="billetes")

