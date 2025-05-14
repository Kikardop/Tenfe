import jsPDF from "jspdf"

export const generarPDF = async (billete, viajeInfo) => {
  // Crear documento PDF
  const doc = new jsPDF()

  // Definir colores - MODIFICADO: Cambio de rojo a azul según el logo
  const colorPrimario = [0, 120, 212] // Azul MasTenfe
  const colorSecundario = [29, 53, 87] // Azul oscuro
  const colorGris = [240, 240, 240] // Gris claro

  // ENCABEZADO
  // Fondo del encabezado
  doc.setFillColor(colorPrimario[0], colorPrimario[1], colorPrimario[2])
  doc.rect(0, 0, 210, 40, "F")

  // Título
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  doc.text("Billete de Tren", 15, 20)

  doc.setFontSize(14)
  doc.setFont("helvetica", "normal")
  doc.text("MasTenfe", 15, 30)

  // Número de billete - MODIFICADO: Texto más grande y en negrita
  doc.setFillColor(255, 255, 255)
  doc.roundedRect(100, 10, 95, 20, 2, 2, "F")
  doc.setTextColor(50, 50, 50)
  doc.setFontSize(12) // Aumentado de 10 a 12
  doc.setFont("helvetica", "bold") // Cambiado a negrita
  doc.text(`#${billete.ID_TICKET}`, 105, 22)

  // SECCIÓN ORIGEN-DESTINO
  // Fondo blanco para el contenido principal
  doc.setFillColor(255, 255, 255)
  doc.rect(0, 40, 210, 257, "F")

  // Origen y destino
  doc.setTextColor(50, 50, 50)
  doc.setFontSize(18)
  doc.setFont("helvetica", "bold")
  doc.text(viajeInfo ? viajeInfo.ORIGEN : "Origen", 20, 55)

  doc.setTextColor(50, 50, 50)
  doc.setFontSize(18)
  doc.setFont("helvetica", "bold")
  doc.text(viajeInfo ? viajeInfo.DESTINO : "Destino", 190, 55, null, null, "right")

  // Línea conectora
  doc.setDrawColor(200, 200, 200)
  doc.setLineWidth(0.5)
  doc.line(40, 65, 170, 65)

  // Círculos en los extremos - MODIFICADO: Color primario a azul
  doc.setFillColor(colorPrimario[0], colorPrimario[1], colorPrimario[2]) // Azul
  doc.circle(40, 65, 3, "F")
  doc.setFillColor(colorSecundario[0], colorSecundario[1], colorSecundario[2]) // Azul oscuro
  doc.circle(170, 65, 3, "F")

  // Marca de verificación en el centro
  doc.setFillColor(0, 150, 0)
  doc.circle(105, 65, 3, "F")

  // INFORMACIÓN DEL VIAJE
  // Crear cajas de información
  const startY = 85
  const boxHeight = 25
  const margin = 15
  const boxWidth = 85

  // Primera fila
  // Fecha
  doc.setFillColor(colorGris[0], colorGris[1], colorGris[2])
  doc.roundedRect(margin, startY, boxWidth, boxHeight, 2, 2, "F")

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Fecha", margin + 5, startY + 10)

  doc.setTextColor(50, 50, 50)
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text(new Date(viajeInfo ? viajeInfo.FECHA : billete.FECHA_COMPRA).toLocaleDateString(), margin + 5, startY + 20)

  // Hora de salida
  doc.setFillColor(colorGris[0], colorGris[1], colorGris[2])
  doc.roundedRect(margin + boxWidth + 10, startY, boxWidth, boxHeight, 2, 2, "F")

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Hora de salida", margin + boxWidth + 15, startY + 10)

  doc.setTextColor(50, 50, 50)
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text(viajeInfo ? viajeInfo.HORA : "N/A", margin + boxWidth + 15, startY + 20)

  // Segunda fila
  const row2Y = startY + boxHeight + 10

  // Estado
  doc.setFillColor(colorGris[0], colorGris[1], colorGris[2])
  doc.roundedRect(margin, row2Y, boxWidth, boxHeight, 2, 2, "F")

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Estado", margin + 5, row2Y + 10)

  // Cambiar color según estado - MODIFICADO: Color para cancelado ahora es azul
  if (billete.ESTADO === "CANCELADO") {
    doc.setTextColor(colorPrimario[0], colorPrimario[1], colorPrimario[2]) // Azul para cancelado
  } else if (billete.ESTADO === "CONFIRMADO") {
    doc.setTextColor(0, 150, 0) // Verde para confirmado
  } else {
    doc.setTextColor(50, 50, 50) // Negro para otros estados
  }

  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text(billete.ESTADO, margin + 5, row2Y + 20)

  // Vagón
  doc.setFillColor(colorGris[0], colorGris[1], colorGris[2])
  doc.roundedRect(margin + boxWidth + 10, row2Y, boxWidth, boxHeight, 2, 2, "F")

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Vagón", margin + boxWidth + 15, row2Y + 10)

  doc.setTextColor(50, 50, 50)
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text(billete.VAGON.toString(), margin + boxWidth + 15, row2Y + 20)

  // Tercera fila
  const row3Y = row2Y + boxHeight + 10

  // Precio - MODIFICADO: Color del precio ahora es azul
  doc.setFillColor(colorGris[0], colorGris[1], colorGris[2])
  doc.roundedRect(margin, row3Y, boxWidth, boxHeight, 2, 2, "F")

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Precio", margin + 5, row3Y + 10)

  doc.setTextColor(colorPrimario[0], colorPrimario[1], colorPrimario[2]) // Azul
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text(`${billete.PRECIO_PAGADO} €`, margin + 5, row3Y + 20)

  // Asiento
  doc.setFillColor(colorGris[0], colorGris[1], colorGris[2])
  doc.roundedRect(margin + boxWidth + 10, row3Y, boxWidth, boxHeight, 2, 2, "F")

  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.text("Asiento", margin + boxWidth + 15, row3Y + 10)

  doc.setTextColor(50, 50, 50)
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text(billete.ASIENTO.toString(), margin + boxWidth + 15, row3Y + 20)

  // CÓDIGO QR
  try {
    // Cargar la imagen QR
    const resp = await fetch("/qr.jpg")
    const blob = await resp.blob()

    // Convertir a Data URL
    const reader = new FileReader()
    const base64 = await new Promise((resolve) => {
      reader.onloadend = () => resolve(reader.result)
      reader.readAsDataURL(blob)
    })

    // Posicionar el QR en la parte inferior central
    const qrSize = 80
    const qrX = (210 - qrSize) / 2 // Centrado horizontalmente
    const qrY = row3Y + boxHeight + 20 // Debajo de la última fila de información

    // Fondo para el QR
    doc.setFillColor(255, 255, 255)
    doc.roundedRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 30, 3, 3, "F")
    doc.setDrawColor(230, 230, 230)
    doc.setLineWidth(0.5)
    doc.roundedRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 30, 3, 3, "S")

    // Añadir QR
    doc.addImage(base64, "JPEG", qrX, qrY, qrSize, qrSize)

    // Texto debajo del QR
    doc.setTextColor(100, 100, 100)
    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    doc.text("Escanea para embarcar", 105, qrY + qrSize + 15, null, null, "center")
  } catch (e) {
    console.warn("No se pudo cargar el QR para el PDF:", e)
  }

  // PIE DE PÁGINA
  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.text("¡Gracias por viajar con MasTenfe!", 105, 280, null, null, "center")
  doc.text("Este documento es válido como comprobante de viaje", 105, 285, null, null, "center")

  // Guardar el PDF
  doc.save(`billete_${billete.ID_TICKET}.pdf`)
}
