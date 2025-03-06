from sqlalchemy import create_engine, ForeignKey, Date, Enum as SQLEnum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from sqlalchemy import Column, Integer, String, Float
from fastapi import FastAPI




# Database configuration
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://webapp:admin@localhost/webapp"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Database Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# SQLAlchemy Models

class Usuario(Base):
    __tablename__ = "USUARIO"

    ID_USUARIO = Column(Integer, primary_key=True, autoincrement=True)
    DNI = Column(String(20), unique=True, nullable=False)
    EMAIL = Column(String(100), unique=True, nullable=False)
    CONTRASEÑA = Column(String(255), nullable=False)
    TELEFONO = Column(String(20), nullable=False)
    NOMBRE = Column(String(50), nullable=False)
    APELLIDOS = Column(String(100), nullable=False)
    FECHA_NACIMIENTO = Column(Date, nullable=False)
    PAIS = Column(String(50), nullable=False)
    CODIGO_POSTAL = Column(String(10), nullable=False)

    # Relationships
    reservas = relationship("Reservas", back_populates="usuario")
    historial_viajes = relationship("Historial_Viajes", back_populates="usuario")

class Administrador(Base):
    __tablename__ = "ADMINISTRADOR"

    ID_ADMIN = Column(Integer, primary_key=True, autoincrement=True)
    DNI = Column(String(20), unique=True, nullable=False)
    EMAIL = Column(String(100), unique=True, nullable=False)
    CONTRASEÑA = Column(String(255), nullable=False)
    TELEFONO = Column(String(20), nullable=False)
    NOMBRE = Column(String(50), nullable=False)
    APELLIDOS = Column(String(100), nullable=False)
    FECHA_NACIMIENTO = Column(Date, nullable=False)
    PAIS = Column(String(50), nullable=False)
    CODIGO_POSTAL = Column(String(10), nullable=False)

    

class Estaciones(Base):
    __tablename__ = "ESTACIONES"

    ID_ESTACION = Column(Integer, primary_key=True, autoincrement=True)
    NOMBRE = Column(String(50), nullable=False)
    CIUDAD = Column(String(50), nullable=False)
    CODIGO_POSTAL = Column(String(10), nullable=False)

    # Relationships
    viajes_origen = relationship("Viaje",foreign_keys="[Viaje.ORIGEN]", back_populates="origen_rel")
    viajes_destino = relationship("Viaje",foreign_keys="[Viaje.DESTINO]", back_populates="destino_rel")


class Viaje(Base):
    __tablename__ = "VIAJE"

    ID_VIAJE = Column(Integer, primary_key=True, autoincrement=True)
    ORIGEN = Column(Integer,ForeignKey("ESTACIONES.ID_ESTACION"), nullable=False)
    DESTINO = Column(Integer,ForeignKey("ESTACIONES.ID_ESTACION"), nullable=False)
    HORA = Column(String(5), nullable=False)
    FECHA = Column(Date, nullable=False)
    PRECIO = Column(Float, nullable=False)
    MATRICULA_TREN = Column(String(20),ForeignKey("TREN.MATRICULA"), nullable=False)
    RETRASO = Column(Integer, nullable=False)

    # Relationships
    origen_rel = relationship("Estaciones",foreign_keys=[ORIGEN], back_populates="viajes_origen")
    destino_rel = relationship("Estaciones",foreign_keys=[DESTINO], back_populates="viajes_destino")
    tren = relationship("Tren", back_populates="viajes")
    reservas = relationship("Reservas", back_populates="viaje")

class Tren(Base):
    __tablename__ = "TREN"

    MATRICULA = Column(String(20), primary_key=True)
    VAGONES = Column(Integer, nullable=False)
    ASIENTOS = Column(Integer, nullable=False)

    # Relationships
    viajes = relationship("Viaje", back_populates="tren")

class Reservas(Base):
    __tablename__ = "RESERVAS"

    ID_RESERVA = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer,ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_VIAJE = Column(Integer, ForeignKey("VIAJE.ID_VIAJE"),nullable=False)
    ESTADO = Column(String(50), nullable=False) #CAMBIO - estaba en historial, pero ahí no tiene sentido porque el estado era si la reserva habia pasado ya o no

    # Relationships
    usuario = relationship("Usuario", back_populates="reservas")
    viaje = relationship("Viaje", back_populates="reservas")
    billetes = relationship("Billete", back_populates="reserva")
    historial_viajes = relationship("Historial_Viajes", back_populates="reserva")


class Billete(Base):
    __tablename__ = "BILLETE"

    ID_BILLETE = Column(Integer, primary_key=True, autoincrement=True)
    ID_RESERVA = Column(Integer,ForeignKey("RESERVAS.ID_RESERVA"), nullable=False)
    NOMBRE = Column(String(50), nullable=False)
    APELLIDOS = Column(String(100), nullable=False)
    VAGON = Column(Integer, nullable=False)
    ASIENTO = Column(Integer, nullable=False)

     # Relationships
    reserva = relationship("Reservas", back_populates="billetes")


class Historial(Base):
    __tablename__ = "HISTORIAL_VIAJES"

    ID_HISTORIAL = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_RESERVA = Column(Integer, ForeignKey("RESERVAS.ID_RESERVA"), nullable=False)
    #FECHA = Column(Date, nullable=False) - NO TIENE SENTIDO GUARDAR LA FECHA DE CREACION DEL HISTORIAL (?)

     # Relationships
    usuario = relationship("Usuario", back_populates="historial_viajes")
    reserva = relationship("Reservas", back_populates="historial_viajes")
