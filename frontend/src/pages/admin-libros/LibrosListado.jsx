import { Table, Button } from "react-bootstrap";

const LibrosListado = ({ libros, filtro, onEditar, onEliminar }) => {
  const librosFiltrados = filtro ? libros.filter(l => l.estado === filtro) : libros;

  return (
    <div className="libros-listado-container">
      <Table striped bordered hover responsive className="admin-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>ISBN</th>
            <th>Categoría</th>
            <th>Disponible</th>
            <th>Prestado</th>
            <th>Dañado</th>
            <th>Baja</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {librosFiltrados.length > 0 ? (
            librosFiltrados.map(libro => (
              <tr key={libro.id}>
                <td>{libro.titulo}</td>
                <td>{libro.autor}</td>
                <td>{libro.isbn}</td>
                <td>{libro.categoria}</td>
                <td>{libro.cantidadDisponible}</td>
                <td>{libro.cantidadPrestado}</td>
                <td>{libro.cantidadDañado}</td>
                <td>{libro.cantidadBaja}</td>
                <td>{libro.estado}</td>
                <td>
                  <Button size="sm" onClick={() => onEditar(libro)}>Editar</Button>
                  <Button size="sm" variant="danger" onClick={() => onEliminar(libro.id)}>Eliminar</Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="10" className="text-center">No hay libros en esta categoría.</td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default LibrosListado;
