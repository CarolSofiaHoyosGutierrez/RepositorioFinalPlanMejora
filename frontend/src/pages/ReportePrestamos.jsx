import { useState } from "react";
import API from "../services/api";
import { Container, Row, Col, Form, Button, Table } from "react-bootstrap";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./ReportePrestamos.css"; // archivo CSS externo

const ReportePrestamos = () => {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [reportes, setReportes] = useState({ activos: [], vencidos: [], devueltos: [] });

  const generarReporte = async () => {
    if (!fechaInicio || !fechaFin) {
      alert("Debes seleccionar ambas fechas");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await API.get(`/prestamos/reporte-prestamos?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReportes(res.data);
    } catch (err) {
      console.error(err);
      alert("Error al generar el reporte");
    }
  };

  const exportarCSVProfesional = (datos, nombreArchivo) => {
    if (!datos || datos.length === 0) {
      alert("No hay datos para exportar");
      return;
    }
    const filas = datos.map((p) => ({
      ID: p.id,
      Usuario: p.Usuario ? p.Usuario.nombre : "Sin usuario",
      Email: p.Usuario ? p.Usuario.email : "",
      Libro: p.Libro ? p.Libro.titulo : "Sin libro",
      Autor: p.Libro ? p.Libro.autor : "",
      "Fecha Préstamo": p.fechaPrestamo ? new Date(p.fechaPrestamo).toLocaleDateString() : "-",
      "Fecha Vencimiento": p.fechaVencimiento ? new Date(p.fechaVencimiento).toLocaleDateString() : "-",
      "Fecha Devolución": p.fechaDevolucion ? new Date(p.fechaDevolucion).toLocaleDateString() : "-",
    }));

    const bom = "\uFEFF";

    const csvContent = bom + [
      Object.keys(filas[0]).join(";"),
      ...filas.map((row) =>
        Object.values(row)
          .map((v) => `"${String(v).replace(/\n/g, " ")}"`)
          .join(";")
      ),
    ].join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", nombreArchivo);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportarPDFProfesional = (datos, nombreArchivo) => {
    if (!datos || datos.length === 0) {
      alert("No hay datos para exportar");
      return;
    }
    const doc = new jsPDF({ orientation: "portrait" });

    doc.setFontSize(18);
    doc.setTextColor(0, 204, 0);
    const title = "Reporte de Préstamos";
    const pageWidth = doc.internal.pageSize.getWidth();
    const textWidth = doc.getTextWidth(title);
    doc.text(title, (pageWidth - textWidth) / 2, 20);

    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text(`Generado: ${new Date().toLocaleString()}`, pageWidth - 60, 28);

    const encabezados = [["ID","Usuario","Email","Libro","Autor","Fecha Préstamo","Fecha Vencimiento","Fecha Devolución"]];

    const filas = datos.map((p) => [
      p.id,
      p.Usuario?.nombre || "Sin usuario",
      p.Usuario?.email || "",
      p.Libro?.titulo || "Sin libro",
      p.Libro?.autor || "",
      p.fechaPrestamo ? new Date(p.fechaPrestamo).toLocaleDateString() : "-",
      p.fechaVencimiento ? new Date(p.fechaVencimiento).toLocaleDateString() : "-",
      p.fechaDevolucion ? new Date(p.fechaDevolucion).toLocaleDateString() : "-"
    ]);

    const margen = 14;
    const anchoPagina = pageWidth - margen * 2;
    const numCols = encabezados[0].length;
    const anchoColumna = anchoPagina / numCols;

    autoTable(doc, {
      head: encabezados,
      body: filas,
      startY: 35,
      styles: {
        fontSize: 10,
        cellPadding: 2,
        overflow: "linebreak",
        valign: "middle",
        halign: "left",
      },
      headStyles: {
        fillColor: [0, 204, 0],
        textColor: 0,
        fontStyle: "bold",
        cellPadding: 2,
      },
      columnStyles: Object.fromEntries([...Array(numCols).keys()].map(i => [i, { cellWidth: anchoColumna }])),
      margin: { left: margen, right: margen },
      didDrawCell: (data) => {
        if (data.cell.raw && data.cell.text.length > 1) {
          data.cell.styles.minCellHeight = data.cell.styles.fontSize * 1.8;
        }
      },
    });

    doc.save(nombreArchivo);
  };

  return (
    <Container className="reporte-container">
      <h2 className="reporte-title">Reporte de Préstamos 📚</h2>

      <Row className="mb-4 filtros-row">
        <Col md={3}>
          <Form.Label>Fecha inicio</Form.Label>
          <Form.Control type="date" value={fechaInicio} onChange={(e) => setFechaInicio(e.target.value)} className="input-fecha"/>
        </Col>
        <Col md={3}>
          <Form.Label>Fecha fin</Form.Label>
          <Form.Control type="date" value={fechaFin} onChange={(e) => setFechaFin(e.target.value)} className="input-fecha"/>
        </Col>
        <Col md={3} className="d-flex align-items-end">
          <Button onClick={generarReporte} className="btn-generar">Generar reporte</Button>
        </Col>
      </Row>

      {["activos", "vencidos", "devueltos"].map((estado) => (
        <div key={estado} className="mb-5 reporte-seccion">
          <h4 className="estado-title">{estado.charAt(0).toUpperCase() + estado.slice(1)}</h4>
          <div className="d-flex mb-2">
            <Button size="sm" className="btn-export" onClick={() => exportarCSVProfesional(reportes[estado], `${estado}_prestamos.csv`)}>
              Exportar CSV
            </Button>
            <Button size="sm" className="btn-export ms-2" onClick={() => exportarPDFProfesional(reportes[estado], `${estado}_prestamos.pdf`)}>
              Exportar PDF
            </Button>
          </div>
          <Table striped bordered hover responsive className="reporte-table">
            <thead>
              <tr>
                <th>ID Préstamo</th>
                <th>Usuario</th>
                <th>Libro</th>
                <th>Fecha Préstamo</th>
                <th>Fecha Vencimiento</th>
                <th>Fecha Devolución</th>
              </tr>
            </thead>
            <tbody>
              {reportes[estado].length > 0 ? (
                reportes[estado].map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.Usuario ? `${p.Usuario.nombre} (${p.Usuario.email})` : "Sin usuario"}</td>
                    <td>{p.Libro ? `${p.Libro.titulo} (${p.Libro.autor})` : "Sin libro"}</td>
                    <td>{p.fechaPrestamo ? new Date(p.fechaPrestamo).toLocaleDateString() : "-"}</td>
                    <td>{p.fechaVencimiento ? new Date(p.fechaVencimiento).toLocaleDateString() : "-"}</td>
                    <td>{p.fechaDevolucion ? new Date(p.fechaDevolucion).toLocaleDateString() : "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">No hay préstamos {estado}</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      ))}
    </Container>
  );
};

export default ReportePrestamos;
