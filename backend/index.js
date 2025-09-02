const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const { swaggerUi, specs } = require('./swagger'); // Importamos Swagger


// Middleware
app.use(cors());
app.use(express.json());

const usuarioRoutes = require('./src/routes/usuarioRoutes');
app.use('/api/usuarios', usuarioRoutes);

const libroRoutes = require('./src/routes/libroRoutes');
app.use('/api/libros', libroRoutes);

const prestamoRoutes = require('./src/routes/prestamoRoutes');
app.use('/api/prestamos', prestamoRoutes);

const { sequelize, Usuario } = require('./src/models');

// Probar conexión a la DB
sequelize.authenticate()
  .then(() => console.log('✅ Conectado a MySQL correctamente'))
  .catch(err => console.error('❌ Error al conectar a MySQL:', err));

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡Servidor backend funcionando!');
});

sequelize.sync({ force: false }).then(async () => {
  console.log('✅ Tablas sincronizadas con MySQL');

  // Crear usuario Admin si no existe
  const admin = await Usuario.findOne({ where: { email: 'admin@prueba.com' } });
  if (!admin) {
    await Usuario.create({
      nombre: 'Admin Prueba',
      email: 'admin@prueba.com',
      password: '123456',
      rol: 'admin'
    });
  }

  // Crear usuario Lector si no existe
  const lector = await Usuario.findOne({ where: { email: 'lector@prueba.com' } });
  if (!lector) {
    await Usuario.create({
      nombre: 'Lector Prueba',
      email: 'lector@prueba.com',
      password: '123456',
      rol: 'lector'
    });
  }

  console.log('Usuarios de prueba listos ✅');
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Levantar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
 