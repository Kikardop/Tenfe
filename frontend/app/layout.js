import '../globals.css';
import Navbar from '@app/components/navbar';
import { monstserrat } from '@app/components/fuentes';
import Footer from '@app/components/footer';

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
