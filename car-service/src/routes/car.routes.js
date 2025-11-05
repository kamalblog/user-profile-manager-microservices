import express from "express";
import { getCars, addCar ,getCarsId,internalGetCar} from "../controllers/car.controller.js";
import { verifyToken , userFromGateway  } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

import { addCarValidation, carIdParam } from "../validators/carValidator.js";
import { validate } from "../validators/validateRequest.js";

const router = express.Router();

/**
 * @swagger
 * /cars:
 *   get:
 *     summary: Get all available cars with filters
 *     tags: [Cars]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema: { type: string }
 *       - in: query
 *         name: make
 *         schema: { type: string }
 *       - in: query
 *         name: minPrice
 *         schema: { type: number }
 *     responses:
 *       200:
 *         description: List of cars
 */
router.get("/" , getCars);

/**
 * @swagger
 * /cars:
 *   post:
 *     summary: Add new car (Admin only)
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plateNumber: { type: string, example: "MH12AB9999" }
 *               make: { type: string, example: "Honda" }
 *               model: { type: string, example: "City" }
 *               type: { type: string, example: "Sedan" }
 *               pricePerDay: { type: number, example: 2000 }
 *               city: { type: string, example: "Pune" }
 *     responses:
 *       201:
 *         description: Car added successfully
 */
router.post("/", verifyToken, requireRole("admin"),addCarValidation,validate, addCar);
       
/**
 * @swagger
 * /cars/{id}:
 *   get:
 *     summary: get a cars by id
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Get A Cars By Id
 */
router.get("/:id", verifyToken,carIdParam,validate, getCarsId);

/**
 * @swagger
 * /cars/internal/getCar:
 *   post:
 *     summary: Internal encrypted car fetch for Booking-Service
 *     tags: [Internal]
 *     description: Receives encrypted payload `{carId}` and returns encrypted car data.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               payload:
 *                 type: string
 *                 example: "IV:EncryptedData"
 *     responses:
 *       200:
 *         description: Encrypted car data response
 */

router.post("/internal/getCar", internalGetCar);


export default router;
