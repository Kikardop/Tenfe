import Footer from './components/footer';
import Carrusel from './components/carrusel';
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col p-4 bg-gray-100">
      {/* Contenedor principal con fondo gris claro */}
      <section className="mt-4 flex flex-col items-center gap-4">
        {/* Sección principal con margen superior y gap */}
        <Link href="/vistas/inicio_sesion"> 
        <button className="bg-blue-600 text-white text-2xl font-bold py-4 px-8 rounded-lg shadow-md hover:bg-blue-700">
          COMENZAR
        </button>
        </Link>
        <div className="w-full border-t border-gray-300 mt-4"></div>
        <p className="text-lg text-gray-800 mt-4">¿POR QUÉ TENFE?</p>
        <Carrusel />
        </section>
    </main>
  );
}

/*
Carga de la pagina principal de usuario Pruebas
*/

/*
import Inicio_sesion from '@/app/vistas/inicio_sesion/page';
export default function Home() {
  return (
    <Inicio_sesion/>
  );
}*/

/*
import Formulario_registro from 'vistas/formulario_registro/page';
export default function Home() {
  return (
    <Formulario_registro/>
  );
}
*/

/*
import Reserva_viajes from '@/app/vistas/reserva_viajes/page';
export default function Home() {
  return (
    <Reserva_viajes/>
  );
}*/


/*
import Pagina_principal from '@/app/vistas/pagina_principal/page';
export default function Home() {
  return (
    <Pagina_principal/>
  );
}*/