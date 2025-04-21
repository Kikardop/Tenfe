import jsPDF from "jspdf";

export const generarPDF = async (billete) => {
  const doc = new jsPDF();

  
  const logo = new Image();
  logo.src = "/logo_mastenfe.jpeg";

  logo.onload = () => {
    doc.addImage(logo, "JPEG", 10, 10, 30, 15); // x, y, width, height

    doc.setFontSize(16);
    doc.text("Billete Tenfe", 105, 25, null, null, "center");

    doc.setFontSize(12);
    doc.text(`Origen: ${billete.origen}`, 20, 50);
    doc.text(`Destino: ${billete.destino}`, 20, 60);
    doc.text(`Fecha: ${billete.fecha}`, 20, 70);
    doc.text(`Hora: ${billete.hora}`, 20, 80);
    doc.text(`Vagón: ${billete.vagon}`, 20, 90);
    doc.text(`Asiento: ${billete.asiento}`, 20, 100);
    doc.text(`Precio: ${billete.precio}€`, 20, 110);
    doc.text(`ID Carnet: ${billete.idCarnet}`, 20, 120);

    doc.setFontSize(10);
    doc.text("¡Gracias por viajar con Tenfe!", 105, 150, null, null, "center");

    doc.save(`billete_${billete.id}.pdf`);
  };
};