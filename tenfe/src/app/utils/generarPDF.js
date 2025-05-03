import jsPDF from "jspdf";

export const generarPDF = async (billete) => {
  const doc = new jsPDF();

  
  const logo = new Image();
  logo.src = "/logo_mastenfe.jpeg";

  logo.onload = () => {
    doc.addImage(logo, "JPEG", 10, 10, 30, 15);

    doc.setFontSize(16);
    doc.text("Billete Tenfe", 105, 25, null, null, "center");

    doc.setFontSize(12);
    // Identificador único del billete
    doc.text(`ID Ticket: ${billete.ID_TICKET}`, 20, 50);
    // Usuario y viaje
    doc.text(`Usuario: ${billete.ID_USUARIO}`, 20, 60);
    doc.text(`Viaje: ${billete.ID_VIAJE}`, 20, 70);
    // Fecha de compra y estado
    doc.text(`Fecha de compra: ${billete.FECHA_COMPRA}`, 20, 80);
    doc.text(`Estado: ${billete.ESTADO}`, 20, 90);
    // Vagón, asiento y precio
    doc.text(`Vagón: ${billete.VAGON}`, 20, 100);
    doc.text(`Asiento: ${billete.ASIENTO}`, 20, 110);
    doc.text(`Precio: ${billete.PRECIO_PAGADO} €`, 20, 120);

    doc.setFontSize(10);
    doc.text("¡Gracias por viajar con Tenfe!", 105, 150, null, null, "center");

    // Usa el ID_TICKET para el nombre de archivo
    doc.save(`billete_${billete.ID_TICKET}.pdf`);
  };
};