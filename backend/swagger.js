// backend/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const path = require('path');

// Opciones de Swagger
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Biblioteca Virtual',
      version: '1.0.0',
      description: 'Documentación de la API de la Biblioteca Virtual usando Swagger',
    },
    servers: [
      {
        url: 'http://localhost:5000', // tu puerto real
      },
    ],
  },
  apis: [path.join(__dirname, './src/routes/*.js')],
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs }; // exportamos correctamente
