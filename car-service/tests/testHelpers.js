import sequelize from "../src/config/db.js";
import Car from "../src/models/car.model.js";
import jwt from "jsonwebtoken";

export const resetDB = async () => {
  await sequelize.sync({ force: true });
};

export const fakeAdminToken = () => {
  return jwt.sign(
    { id: 1, role: "admin" },
    process.env.JWT_SECRET || "testsecret",
    { expiresIn: "1h" }
  );
};

export const fakeUserToken = () => {
  return jwt.sign(
    { id: 2, role: "user" },
    process.env.JWT_SECRET || "testsecret",
    { expiresIn: "1h" }
  );
};
