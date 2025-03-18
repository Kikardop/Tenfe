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
    FECHA_NACIMIENTO = Column(Date, nullable=True)
    PAIS = Column(String(50), nullable=True)
    CODIGO_POSTAL = Column(String(10), nullable=True)

    # Relationships
    billete = relationship("Billete", back_populates="usuario")
    historial = relationship("Historial", back_populates="usuario")

class Administrador(Base):
    __tablename__ = "ADMINISTRADOR"

    ID_ADMIN = Column(Integer, primary_key=True, autoincrement=True)
    DNI = Column(String(20), unique=True, nullable=False)
    EMAIL = Column(String(100), unique=True, nullable=False)
    CONTRASEÑA = Column(String(255), nullable=False)
    TELEFONO = Column(String(20), nullable=False)
    NOMBRE = Column(String(50), nullable=False)
    APELLIDOS = Column(String(100), nullable=False)
    FECHA_NACIMIENTO = Column(Date, nullable=True)
    PAIS = Column(String(50), nullable=True)
    CODIGO_POSTAL = Column(String(10), nullable=True)

    

class Estacion(Base):
    __tablename__ = "ESTACION"

    ID_ESTACION = Column(Integer, primary_key=True, autoincrement=True)
    NOMBRE = Column(String(50), nullable=False)
    CIUDAD = Column(String(50), nullable=False)
    CODIGO_POSTAL = Column(String(10), nullable=False)

    # Relationships
    origen = relationship("Viaje",foreign_keys="[Viaje.ORIGEN]", back_populates="origen")
    destino = relationship("Viaje",foreign_keys="[Viaje.DESTINO]", back_populates="destino")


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

class Tren(Base):
    __tablename__ = "TREN"

    MATRICULA = Column(String(20), primary_key=True)
    VAGON = Column(Integer, nullable=False)
    ASIENTO = Column(Integer, nullable=False)

    # Relationships
    viaje = relationship("Viaje", back_populates="tren")


class Billete(Base):
    __tablename__ = "BILLETE"

    ID_BILLETE = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_VIAJE = Column(Integer, ForeignKey("VIAJE.ID_VIAJE"), nullable=False)
    VAGON = Column(Integer, nullable=False)
    ASIENTO = Column(Integer, nullable=False)

     # Relationships
    historial = relationship("Historial", back_populates="billete")
    usuario = relationship("Usuario", back_populates="billete")
    viaje = relationship("Viaje", back_populates="billete")
    historial = relationship("Historial", back_populates="billete")

class Historial(Base):
    __tablename__ = "HISTORIAL"

    ID_HISTORIAL = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_BILLETE = Column(Integer, ForeignKey("BILLETE.ID_BILLETE"), nullable=False)
    #FECHA = Column(Date, nullable=False) - NO TIENE SENTIDO GUARDAR LA FECHA DE CREACION DEL HISTORIAL (?)

     # Relationships
    usuario = relationship("Usuario", back_populates="historial")
    billete = relationship("Billete", back_populates="historial")
