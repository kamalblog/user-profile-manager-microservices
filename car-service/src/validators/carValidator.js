import { body, param } from "express-validator";

export const addCarValidation = [
  body("plateNumber")
    .isString()
    .isLength({ min: 5 })
    .withMessage("Plate number is required and must be at least 5 characters long"),
  body("make")
    .isString()
    .isLength({ min: 2 })
    .withMessage("Make (manufacturer) is required"),
  body("model")
    .isString()
    .isLength({ min: 1 })
    .withMessage("Model is required"),
  body("type")
    .isString()
    .isIn(["Sedan", "SUV", "Hatchback", "Electric", "Luxury", "Truck"])
    .withMessage("Type must be one of Sedan, SUV, Hatchback, Electric, Luxury, Truck"),
  body("pricePerDay")
    .isFloat({ gt: 0 })
    .withMessage("Price per day must be a positive number"),
  body("city")
    .isString()
    .isLength({ min: 2 })
    .withMessage("City is required and must be valid"),
];

export const carIdParam = [
  param("id").isInt({ min: 1 }).withMessage("Car ID must be a valid positive integer"),
];
