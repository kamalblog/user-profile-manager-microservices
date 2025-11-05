import express from "express";
import { register, login , getUserId , internalGetUser } from "../controllers/auth.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { validate } from "../validators/validateRequest.js";
import { registerValidation, loginValidation, userIdValidation } from "../validators/authValidator.js";
const router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post("/register",registerValidation, validate, register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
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
 *                 example: "user@example.com"
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
router.post("/login", loginValidation, validate, login);

/**
 * @swagger
 * /auth/{id}:
 *   get:
 *     summary: get a user by id
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Get A User By Id
 */
router.get("/:id", verifyToken, userIdValidation, validate, getUserId);

/**
 * @swagger
 * /auth/internal/getUser:
 *   post:
 *     summary: Internal encrypted API to fetch user details (used by Booking-Service)
 *     description: 
 *       This internal route accepts an encrypted payload containing `{userId}` and returns encrypted user data.  
 *       Used for **microservice-to-microservice** communication — not for public use.
 *     tags: [Internal]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               payload:
 *                 type: string
 *                 example: "UoWbOi4BYvJhU9Tt91QZtw==:6SxHhGuZ9H..."
 *     responses:
 *       200:
 *         description: Encrypted user data returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 encrypted:
 *                   type: string
 *                   example: "a2F1LmF3ZT...:VFBzdlF5..."
 */
router.post("/internal/getUser", internalGetUser);

export default router;
