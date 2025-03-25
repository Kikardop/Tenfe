//La Navbar se importa aquí por que quiero que esté en todas las páginas
//import Navbar from './components/navbar';
import './globals.css';
import Navbar from './components/navbar';


export const metadata = {
  title: 'Tenfe',
  description: 'Aplicación de reserva de trenes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}