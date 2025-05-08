from datetime import datetime
import uuid
from sqlalchemy import Column, Integer, ForeignKey, String, Float, Date, Enum
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base

#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Billete(Base):
    __tablename__ = "BILLETE" 

    ID_TICKET = Column(String(36), default=lambda: str(uuid.uuid4()), nullable=False)
    ID_USUARIO   = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), primary_key=True, nullable=False)
    ID_VIAJE = Column(Integer,ForeignKey("VIAJE.ID_VIAJE", ondelete="CASCADE"),primary_key=True, nullable=False)
    VAGON        = Column(Integer, nullable=False)
    ASIENTO      = Column(Integer, nullable=False)
    FECHA_COMPRA     = Column(Date, default=datetime.utcnow, nullable=False)
    PRECIO_PAGADO    = Column(Float, nullable=False)
    ESTADO           = Column(
        Enum('CONFIRMADO', 'CANCELADO',  name='estado_billete'),
        default='CONFIRMADO', nullable=False
    )


    usuario      = relationship("Usuario", back_populates="billete")
    viaje        = relationship("Viaje",   back_populates="billete")

