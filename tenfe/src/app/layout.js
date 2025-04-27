//La Navbar se importa aquí por que quiero que esté en todas las páginas
import './globals.css';
import Navbar from './components/navbar';
import { monstserrat } from './components/fuentes';
import Footer from './components/footer';
export const metadata = {
  title: 'Tenfe',
  description: 'Aplicación de reserva de trenes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`
          ${monstserrat.className} antialiased 
          flex flex-col min-h-screen
        `}
      >
        <Navbar />

        <main className="container mx-auto px-4 py-8 flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}