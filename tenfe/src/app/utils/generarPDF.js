import jsPDF from "jspdf"

export const generarPDF = async (billete, viajeInfo) => {
  const doc = new jsPDF()

  // Añadir un fondo con gradiente (simulado con rectángulos)
  doc.setFillColor(230, 57, 70) // Color rojo
  doc.rect(0, 0, 210, 40, "F")

  doc.setFillColor(240, 67, 80) // Color rojo más claro
  doc.rect(0, 0, 210, 30, "F")

  // Añadir título
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  doc.text("Billete de Tren", 105, 20, null, null, "center")

  doc.setFontSize(12)
  doc.setFont("helvetica", "normal")
  doc.text("MasTenfe", 105, 28, null, null, "center")

  // Información del billete
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(16)
  doc.setFont("helvetica", "bold")
  doc.text(`Billete #${billete.ID_TICKET}`, 20, 50)

  // Origen y destino
  doc.setFontSize(14)
  doc.text(viajeInfo ? viajeInfo.ORIGEN : "Origen", 40, 70)
  doc.text(viajeInfo ? viajeInfo.DESTINO : "Destino", 160, 70)

  // Línea conectora
  doc.setDrawColor(200, 200, 200)
  doc.setLineWidth(0.5)
  doc.line(60, 70, 140, 70)

  // Círculos en los extremos
  doc.setFillColor(230, 57, 70) // Rojo
  doc.circle(60, 70, 3, "F")
  doc.setFillColor(69, 123, 157) // Azul
  doc.circle(140, 70, 3, "F")

  // Detalles del viaje
  doc.setFontSize(12)
  doc.setFont("helvetica", "normal")

  // Columna izquierda
  doc.text("Fecha de compra:", 20, 90)
  doc.text("Fecha del viaje:", 20, 100)
  doc.text("Hora de salida:", 20, 110)
  doc.text("Estado:", 20, 120)
  doc.text("Vagón:", 20, 130)
  doc.text("Asiento:", 20, 140)

  // Columna derecha
  doc.setFont("helvetica", "bold")
  doc.text(new Date(billete.FECHA_COMPRA).toLocaleDateString(), 100, 90)
  doc.text(viajeInfo ? new Date(viajeInfo.FECHA).toLocaleDateString() : "N/A", 100, 100)
  doc.text(viajeInfo ? viajeInfo.HORA : "N/A", 100, 110)
  doc.text(billete.ESTADO, 100, 120)
  doc.text(billete.VAGON.toString(), 100, 130)
  doc.text(billete.ASIENTO.toString(), 100, 140)

  // Precio
  doc.setFontSize(16)
  doc.text("Precio:", 20, 160)
  doc.setTextColor(230, 57, 70) // Rojo
  doc.text(`${billete.PRECIO_PAGADO} €`, 100, 160)

  // --- Incrustar código QR ---
  try {
    // 1) Cargar la imagen desde tu public folder
    const resp = await fetch("/qr.jpg")
    const blob = await resp.blob()

    // 2) Convertir a Data URL
    const reader = new FileReader()
    const base64 = await new Promise((resolve) => {
      reader.onloadend = () => resolve(reader.result)
      reader.readAsDataURL(blob)
    })

    // 3) Añadir al PDF: (x=150, y=50, ancho=40, alto=40)
    doc.addImage(base64, "PNG", 150, 50, 40, 40)
  } catch (e) {
    console.warn("No se pudo cargar el QR para el PDF:", e)
  }
  // Pie de página
  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.text("¡Gracias por viajar con MasTenfe!", 105, 270, null, null, "center")
  doc.text("Este documento es válido como comprobante de viaje", 105, 275, null, null, "center")

  // Guardar el PDF
  doc.save(`billete_${billete.ID_TICKET}.pdf`)
}
