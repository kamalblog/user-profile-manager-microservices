import { body, param } from "express-validator";

export const registerValidation = [
  body("name").isString().isLength({ min: 2 }).withMessage("Name must be at least 2 characters long"),
  body("email").isEmail().withMessage("Invalid email format"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
  body("phone")
    .optional()
    .isMobilePhone("any")
    .withMessage("Phone number must be valid"),
  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage("Role must be 'user' or 'admin'"),
];

export const loginValidation = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

export const userIdValidation = [
  param("id").isInt({ min: 1 }).withMessage("User ID must be a valid integer"),
];
