// src/models/index.js
const sequelize = require('../config/database'); // tu conexión
const UsuarioModel = require('./Usuario');
const LibroModel = require('./Libro');
const PrestamoModel = require('./Prestamo');

// Inicializamos modelos
const Usuario = UsuarioModel(sequelize);
const Libro = LibroModel(sequelize);
const Prestamo = PrestamoModel(sequelize);

// Ejecutar asociaciones si existen
if (Prestamo.associate) Prestamo.associate({ Usuario, Libro });
if (Libro.associate) Libro.associate({ Usuario, Prestamo });
if (Usuario.associate) Usuario.associate({ Libro, Prestamo });

module.exports = {
  sequelize,
  Usuario,
  Libro,
  Prestamo,
};
