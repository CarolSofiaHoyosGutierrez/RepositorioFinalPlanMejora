const express = require('express');
const router = express.Router();
const librosController = require('../controllers/librosController');
const authMiddleware = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/libros:
 *   post:
 *     summary: Registrar un nuevo libro (solo admin)
 *     tags:
 *       - Libros
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - titulo
 *               - autor
 *               - anio
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Cien años de soledad
 *               autor:
 *                 type: string
 *                 example: Gabriel García Márquez
 *               anio:
 *                 type: integer
 *                 example: 1967
 *     responses:
 *       201:
 *         description: Libro registrado correctamente
 *       400:
 *         description: Error en los datos enviados
 *       401:
 *         description: No autorizado (token inválido o sin permisos de admin)
 */

router.post('/', authMiddleware, librosController.createLibro);

/**
 * @swagger
 * /api/libros:
 *   get:
 *     summary: Obtener lista de libros (catálogo)
 *     tags:
 *       - Libros
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de libros obtenida correctamente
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
 *                   titulo:
 *                     type: string
 *                     example: El amor en los tiempos del cólera
 *                   autor:
 *                     type: string
 *                     example: Gabriel García Márquez
 *                   anio:
 *                     type: integer
 *                     example: 1985
 *       401:
 *         description: No autorizado (token inválido o ausente)
 */

router.get('/', authMiddleware, librosController.getLibros);

/**
 * @swagger
 * /api/libros/{id}:
 *   put:
 *     summary: Actualizar un libro (solo admin)
 *     tags:
 *       - Libros
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Cien años de soledad
 *               autor:
 *                 type: string
 *                 example: Gabriel García Márquez
 *               anio:
 *                 type: integer
 *                 example: 1967
 *     responses:
 *       200:
 *         description: Libro actualizado correctamente
 *       400:
 *         description: Error en los datos enviados
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Libro no encontrado
 */

router.put('/:id', authMiddleware, librosController.updateLibro);

/**
 * @swagger
 * /api/libros/{id}:
 *   get:
 *     summary: Obtener un libro específico por ID
 *     tags:
 *       - Libros
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a consultar
 *     responses:
 *       200:
 *         description: Libro encontrado
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', authMiddleware, librosController.getLibroById);

/**
 * @swagger
 * /api/libros/{id}:
 *   delete:
 *     summary: Eliminar un libro (solo admin)
 *     tags:
 *       - Libros
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a eliminar
 *     responses:
 *       200:
 *         description: Libro eliminado correctamente
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Libro no encontrado
 */
router.delete('/:id', authMiddleware, librosController.deleteLibro);

module.exports = router;