const { Libro, Prestamo, Usuario } = require('../models');
const { Op } = require('sequelize');

// POST /api/libros/:id/prestar
exports.prestarLibro = async (req, res) => {
  try {
    console.log("Usuario:", req.usuario);
    console.log("ID del libro:", req.params.id);
    const libro_id = req.params.id;
    const usuario_id = req.usuario.id;

    const libro = await Libro.findByPk(libro_id);
    if (!libro) return res.status(404).json({ message: "Libro no encontrado" });

    if (libro.cantidadDisponible <= 0)
      return res.status(400).json({ message: "No hay copias disponibles" });

    const prestamo = await Prestamo.create({
  usuario_id,
  libro_id,
  fechaPrestamo: new Date(),
  fechaVencimiento: new Date(Date.now() + 15*24*60*60*1000), // +15 días
});


    libro.cantidadDisponible -= 1;
    libro.cantidadPrestado += 1;
    libro.estado = calcularEstado(libro);
    await libro.save();

    res.status(201).json(prestamo);
  } catch (error) {
    console.error("❌ Error al prestar libro:", error);
    if (error.parent) {
      console.error("SQL Error:", error.parent);
    }
    res.status(500).json({ message: "Error al procesar préstamo", error: error.message });
  } // <-- aquí cierra correctamente catch y try
}; // <-- ¡esta llave cierra toda la función prestarLibro!

// Función auxiliar para calcular estado (puedes tomar la tuya del modelo Libro)
function calcularEstado(libro) {
  const { cantidad, cantidadDisponible, cantidadPrestado, cantidadDañado, cantidadBaja } = libro;

  if (cantidadDisponible === cantidad) return "Disponible";
  if (cantidadDisponible === 0 && cantidadPrestado === cantidad) return "Prestado";
  if (cantidadDisponible === 0 && cantidadDañado === cantidad) return "Dañado";
  if (cantidadDisponible === 0 && cantidadBaja === cantidad) return "Baja";
  return "Variado";
}

// POST /api/libros/:id/devolver
exports.devolverLibro = async (req, res) => {
  try {
    const libro_id = req.params.id;
    const usuario_id = req.usuario.id;

    // Buscar préstamo activo
    const prestamo = await Prestamo.findOne({
      where: { usuario_id, libro_id, estado: "Activo" },
    });

    if (!prestamo) {
      return res.status(404).json({ message: "No se encontró un préstamo activo de este libro para este usuario" });
    }

    // Actualizar préstamo
    prestamo.estado = "Devuelto";
    prestamo.fechaDevolucion = new Date();
    await prestamo.save();

    // Actualizar inventario
    const libro = await Libro.findByPk(libro_id);
    if (libro) {
      libro.cantidadDisponible += 1;
      libro.cantidadPrestado -= 1;
      libro.estado = calcularEstado(libro);
      await libro.save();
    }

    res.json({ message: "Libro devuelto con éxito ✅", prestamo });
  } catch (error) {
    console.error("❌ Error al devolver libro:", error);
    res.status(500).json({ message: "Error al procesar devolución", error: error.message });
  }
};

// GET /api/libros/reporte-prestamos?fechaInicio=YYYY-MM-DD&fechaFin=YYYY-MM-DD
exports.reportePrestamos = async (req, res) => {
  try {
    const { fechaInicio, fechaFin } = req.query;

    if (!fechaInicio || !fechaFin) {
      return res.status(400).json({ message: "Debes proporcionar fechaInicio y fechaFin" });
    }

    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);
    fin.setHours(23, 59, 59, 999); // incluir todo el último día

    // Traer préstamos dentro del rango
    const { Prestamo, Usuario, Libro } = require('../models');

const prestamos = await Prestamo.findAll({
  where: {
    fechaPrestamo: {
      [require('sequelize').Op.between]: [inicio, fin],
    },
  },
  include: [
    { model: Usuario, attributes: ['id', 'nombre', 'email'] },
    { model: Libro, attributes: ['id', 'titulo', 'autor', 'categoria'] },
  ],
});


    // Separar por estado
    const activos = prestamos.filter(p => p.estado === "Activo");
    const vencidos = prestamos.filter(p => p.estado === "Vencido");
    const devueltos = prestamos.filter(p => p.estado === "Devuelto");

    res.json({ activos, vencidos, devueltos });
  } catch (error) {
    console.error("❌ Error en reportePrestamos:", error);
    res.status(500).json({ message: "Error al generar reporte", error: error.message });
  }
};

// ✅ Listar préstamos del usuario autenticado
exports.getPrestamosUsuario = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;

    const prestamos = await Prestamo.findAll({
      where: { usuario_id },
      include: [
        { model: Libro, attributes: ['id', 'titulo', 'autor', 'categoria'] },
      ],
      order: [['fechaPrestamo', 'DESC']],
    });

    res.json(prestamos);
  } catch (error) {
    console.error("❌ Error en getPrestamosUsuario:", error);
    res.status(500).json({
      message: "Error al obtener préstamos del usuario",
      error: error.message,
    });
  }
};

