import { useState } from "react";
import API from "../services/api";
import { Button, Table, Form } from "react-bootstrap";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import "jspdf-autotable";

const AdminReportePrestamos = () => {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [prestamos, setPrestamos] = useState([]);

  const fetchReporte = async () => {
    try {
      const token = localStorage.getItem("token");
      //const res = await API.get("/reporte-prestamos", {
        //params: { fechaInicio, fechaFin },
        //headers: { Authorization: `Bearer ${token}` },
      //});
      //setPrestamos(res.data);
    } catch (err) {
      alert("Error al cargar reporte");
      console.error(err);
    }
  };

  const exportarPDF = () => {
    const doc = new jsPDF();
    doc.text("Reporte de Préstamos", 14, 10);
    doc.autoTable({
      head: [["Usuario", "Libro", "Estado", "Fecha Préstamo", "Fecha Vencimiento"]],
      body: prestamos.map(p => [
        p.Usuario?.nombre,
        p.Libro?.titulo,
        p.estado,
        new Date(p.fechaPrestamo).toLocaleDateString(),
        new Date(p.fechaVencimiento).toLocaleDateString(),
      ]),
    });
    doc.save("reporte-prestamos.pdf");
  };

  return (
    <div>
      <h2>📊 Reporte de Préstamos</h2>
      <Form className="d-flex gap-2 mb-3">
        <Form.Control
          type="date"
          value={fechaInicio}
          onChange={(e) => setFechaInicio(e.target.value)}
        />
        <Form.Control
          type="date"
          value={fechaFin}
          onChange={(e) => setFechaFin(e.target.value)}
        />
        <Button onClick={fetchReporte}>Generar</Button>
      </Form>

      {prestamos.length > 0 && (
        <>
          <Table striped bordered>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Libro</th>
                <th>Estado</th>
                <th>Fecha Préstamo</th>
                <th>Fecha Vencimiento</th>
              </tr>
            </thead>
            <tbody>
              {prestamos.map((p) => (
                <tr key={p.id}>
                  <td>{p.Usuario?.nombre}</td>
                  <td>{p.Libro?.titulo}</td>
                  <td>{p.estado}</td>
                  <td>{new Date(p.fechaPrestamo).toLocaleDateString()}</td>
                  <td>{new Date(p.fechaVencimiento).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex gap-2">
            <CSVLink data={prestamos} filename="reporte-prestamos.csv" className="btn btn-success">
              Exportar CSV
            </CSVLink>
            <Button onClick={exportarPDF} variant="danger">Exportar PDF</Button>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminReportePrestamos;
