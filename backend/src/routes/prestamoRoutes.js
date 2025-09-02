const express = require('express');
const router = express.Router();
const prestamosController = require('../controllers/prestamosController');
const authMiddleware = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/prestamos/{id}/prestar:
 *   post:
 *     summary: Solicitar préstamo de un libro
 *     tags:
 *       - Préstamos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del libro a prestar
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Libro prestado exitosamente
 *       400:
 *         description: No se pudo realizar el préstamo
 *       401:
 *         description: No autorizado
 */
router.post('/:id/prestar', authMiddleware, prestamosController.prestarLibro);

/**
 * @swagger
 * /api/prestamos/{id}/devolver:
 *   post:
 *     summary: Devolver un libro prestado
 *     tags:
 *       - Préstamos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del libro a devolver
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Libro devuelto correctamente
 *       400:
 *         description: No se pudo devolver el libro
 *       401:
 *         description: No autorizado
 */
router.post("/:id/devolver", authMiddleware, prestamosController.devolverLibro);

/**
 * @swagger
 * /api/prestamos/reporte-prestamos:
 *   get:
 *     summary: Obtener reporte de préstamos en un rango de fechas
 *     tags:
 *       - Préstamos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: fechaInicio
 *         required: true
 *         description: Fecha de inicio del rango (YYYY-MM-DD)
 *         schema:
 *           type: string
 *           format: date
 *           example: 2025-01-01
 *       - in: query
 *         name: fechaFin
 *         required: true
 *         description: Fecha de fin del rango (YYYY-MM-DD)
 *         schema:
 *           type: string
 *           format: date
 *           example: 2025-01-31
 *     responses:
 *       200:
 *         description: Reporte de préstamos generado correctamente
 *       400:
 *         description: Error al generar el reporte
 *       401:
 *         description: No autorizado
 */
router.get('/reporte-prestamos', authMiddleware, prestamosController.reportePrestamos);

/**
 * @swagger
 * /api/prestamos:
 *   get:
 *     summary: Listar préstamos del usuario autenticado
 *     tags:
 *       - Préstamos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de préstamos del usuario autenticado
 *       401:
 *         description: No autorizado
 */
router.get('/', authMiddleware, prestamosController.getPrestamosUsuario);

module.exports = router;
