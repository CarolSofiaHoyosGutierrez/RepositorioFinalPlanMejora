const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

/**
 * @swagger
 * /api/usuarios/register:
 *   post:
 *     summary: Registro de un nuevo usuario
 *     tags:
 *       - Usuarios
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - email
 *               - password
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Juan Pérez
 *               email:
 *                 type: string
 *                 example: juan@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *       400:
 *         description: Error en los datos enviados
 */

router.post('/register', usuariosController.register);

/**
 * @swagger
 * /api/usuarios/login:
 *   post:
 *     summary: Inicio de sesión de un usuario
 *     tags:
 *       - Usuarios
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: juan@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso, retorna token de autenticación
 *       401:
 *         description: Credenciales incorrectas
 */

router.post('/login', usuariosController.login);

/**
 * @swagger
 * /api/usuarios/usuarios-admin:
 *   get:
 *     summary: Obtener lista de todos los usuarios (solo admin)
 *     tags:
 *       - Usuarios
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   nombre:
 *                     type: string
 *                     example: Juan Pérez
 *                   email:
 *                     type: string
 *                     example: juan@example.com
 *                   rol:
 *                     type: string
 *                     example: admin
 *       401:
 *         description: No autorizado (token inválido o faltante)
 *       403:
 *         description: Acceso denegado (no es admin)
 */

router.get('/usuarios-admin', authMiddleware, roleMiddleware('admin'), usuariosController.getUsuarios);

/**
 * @swagger
 * /api/usuarios/perfil:
 *   get:
 *     summary: Obtener datos del perfil del usuario autenticado
 *     tags:
 *       - Usuarios
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 nombre:
 *                   type: string
 *                   example: Juan Pérez
 *                 email:
 *                   type: string
 *                   example: juan@example.com
 *                 rol:
 *                   type: string
 *                   example: lector
 *       401:
 *         description: No autorizado (token inválido o faltante)
 */

router.get('/perfil', authMiddleware, usuariosController.perfil);


module.exports = router;
