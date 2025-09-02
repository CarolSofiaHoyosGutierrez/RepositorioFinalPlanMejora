// backend/src/sync.js
const { sequelize, Usuario, Libro, Prestamo } = require('./models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a MySQL');

    // Crea tablas si no existen (no borra datos)
    await sequelize.sync({ alter: true }); 
    console.log('📦 Tablas sincronizadas');

    process.exit(0);
  } catch (err) {
    console.error('❌ Error al sincronizar:', err);
    process.exit(1);
  }
})();
