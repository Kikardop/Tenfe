from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Viaje(Base):
    __tablename__ = "VIAJE"

    ID_VIAJE = Column(Integer, primary_key=True, autoincrement=True)
    ORIGEN = Column(Integer,ForeignKey("ESTACION.ID_ESTACION"), nullable=False)
    DESTINO = Column(Integer,ForeignKey("ESTACION.ID_ESTACION"), nullable=False)
    HORA = Column(String(5), nullable=False)
    FECHA = Column(Date, nullable=False)
    PRECIO = Column(Float, nullable=False)
    MATRICULA_TREN = Column(String(20),ForeignKey("TREN.MATRICULA"), nullable=False)
    RETRASO = Column(Integer, nullable=False)

    # Relationships
    origen = relationship("Estacion",foreign_keys=[ORIGEN], back_populates="origen")
    destino = relationship("Estacion",foreign_keys=[DESTINO], back_populates="destino")
    tren = relationship("Tren", back_populates="viaje")
    billete = relationship("Billete", back_populates="viaje")
