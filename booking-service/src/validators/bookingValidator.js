import { body, param } from "express-validator";

export const createBookingValidation = [
  body("carId")
    .isInt({ min: 1 })
    .withMessage("Car ID must be a positive integer"),

  body("startDate")
    .isISO8601()
    .withMessage("Start date must be a valid date (YYYY-MM-DD)")
    .custom((value, { req }) => {
      const start = new Date(value);
      if (start < new Date()) {
        throw new Error("Start date cannot be in the past");
      }
      return true;
    }),

  body("endDate")
    .isISO8601()
    .withMessage("End date must be a valid date (YYYY-MM-DD)")
    .custom((value, { req }) => {
      const start = new Date(req.body.startDate);
      const end = new Date(value);
      if (end <= start) {
        throw new Error("End date must be after start date");
      }
      return true;
    }),
];

export const cancelBookingValidation = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("Booking ID must be a valid positive integer"),
];
