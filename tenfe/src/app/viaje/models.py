from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
from tenfe.src.app.estacion.models import Estacion
from tenfe.src.app.tren.models import Tren

class Viaje(Base):
    __tablename__ = "VIAJE"

    ID_VIAJE       = Column(Integer, primary_key=True, autoincrement=True)
    ORIGEN  = Column(String, ForeignKey(Estacion.NOMBRE), nullable=False)
    DESTINO = Column(String, ForeignKey(Estacion.NOMBRE), nullable=False)
    HORA = Column(String(5), nullable=False)
    FECHA = Column(Date, nullable=False)
    PRECIO = Column(Float, nullable=False)
    MATRICULA_TREN = Column(String(20),ForeignKey(Tren.MATRICULA), nullable=False)
    RETRASO = Column(Integer, nullable=False)

    # Relationships
    origen = relationship("Estacion",foreign_keys=[ORIGEN], back_populates="origen")
    destino = relationship("Estacion",foreign_keys=[DESTINO], back_populates="destino")
    tren = relationship("Tren", back_populates="viaje")
    billete = relationship("Billete", back_populates="viaje", cascade="all, delete-orphan", passive_deletes=True)
