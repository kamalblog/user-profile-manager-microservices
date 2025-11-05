import request from "supertest";
import app from "../server.js";
import sequelize from "../src/config/db.js";
import User from "../src/models/user.model.js";
import bcrypt from "bcryptjs";


export const resetDB = async () => {
  await sequelize.sync({ force: true });
};

export const seedTestData = async () => {
  const pw = await bcrypt.hash("123456", 10);
  const admin = await User.create({ name: "Admin", email: "admin@test.com", password: pw, role: "admin" });
  const user = await User.create({ name: "User", email: "user@test.com", password: pw, role: "user" });

  return { admin, user };
};

export const loginAndGetToken = async (email, password = "123456") => {
  const res = await request(app).post("/auth/login").send({ email, password });
  return res.body.token;
};
