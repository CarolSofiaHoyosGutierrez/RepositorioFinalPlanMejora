const { Libro, Prestamo } = require('../models');


// ✅ Registrar libro
exports.createLibro = async (req, res) => {
  try {
    const { titulo, autor, isbn, categoria, cantidad } = req.body;

    // Creamos el libro con los valores iniciales
    const nuevoLibro = await Libro.create({
      titulo,
      autor,
      isbn,
      categoria,
      cantidad,
      cantidadDisponible: cantidad,  // al inicio todo está disponible
      cantidadPrestado: 0,
      cantidadDañado: 0,
      cantidadBaja: 0,
      // estado no lo fijamos aquí → lo define automáticamente el hook del modelo
    });

    res.status(201).json({
      mensaje: "📚 Libro registrado exitosamente",
      libro: nuevoLibro,
    });
  } catch (error) {
    console.error("❌ Error en createLibro:", error);
    res.status(500).json({
      mensaje: "Error al registrar libro",
      error: error.message,
    });
  }
};

// ✅ Listar todos los libros
exports.getLibros = async (req, res) => {
  try {
    const usuario_id = req.usuario.id; // asumimos que usas middleware de auth
    const libros = await Libro.findAll();

    
    // Agregar campo prestadoPorUsuario
    const librosConPrestado = await Promise.all(
      libros.map(async libro => {
        const prestamoActivo = await Prestamo.findOne({
          where: { usuario_id, libro_id: libro.id, estado: "Activo" },
        });
        return {
          ...libro.toJSON(),
          prestadoPorUsuario: !!prestamoActivo,
        };
      })
    );

    res.status(200).json(librosConPrestado);
  } catch (error) {
    console.error("❌ Error en getLibros:", error);
    res.status(500).json({
      mensaje: "Error al obtener libros",
      error: error.message,
    });
  }
};

// ✅ Actualizar libro por ID
exports.updateLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      titulo,
      autor,
      categoria,
      cantidad,
      cantidadDisponible,
      cantidadPrestado,
      cantidadDañado,
      cantidadBaja
    } = req.body;

    // Buscar libro por ID
    const libro = await Libro.findByPk(id);
    if (!libro) {
      return res.status(404).json({ mensaje: "Libro no encontrado" });
    }

    // Actualizar campos permitidos si vienen en el body
    if (titulo !== undefined) libro.titulo = titulo;
    if (autor !== undefined) libro.autor = autor;
    if (categoria !== undefined) libro.categoria = categoria;
    if (cantidad !== undefined) libro.cantidad = cantidad;
    if (cantidadDisponible !== undefined) libro.cantidadDisponible = cantidadDisponible;
    if (cantidadPrestado !== undefined) libro.cantidadPrestado = cantidadPrestado;
    if (cantidadDañado !== undefined) libro.cantidadDañado = cantidadDañado;
    if (cantidadBaja !== undefined) libro.cantidadBaja = cantidadBaja;

    await libro.save();

    res.json({ mensaje: "Libro actualizado ✅", libro });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al actualizar libro", error: error.message });
  }
};

// ✅ Consultar libro específico por ID
exports.getLibroById = async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({ mensaje: "Libro no encontrado" });
    }

    res.status(200).json(libro);
  } catch (error) {
    console.error("❌ Error en getLibroById:", error);
    res.status(500).json({
      mensaje: "Error al obtener libro",
      error: error.message,
    });
  }
};

// ✅ Eliminar libro por ID (solo admin)
exports.deleteLibro = async (req, res) => {
  try {
    const { id } = req.params;

    const libro = await Libro.findByPk(id);
    if (!libro) {
      return res.status(404).json({ mensaje: "Libro no encontrado" });
    }

    await libro.destroy();

    res.json({ mensaje: "Libro eliminado correctamente ✅" });
  } catch (error) {
    console.error("❌ Error en deleteLibro:", error);
    res.status(500).json({
      mensaje: "Error al eliminar libro",
      error: error.message,
    });
  }
};
