import request from "supertest";
import app from "../server.js";
import { resetDB, fakeAdminToken, fakeUserToken } from "./testHelpers.js";

let adminToken, userToken;

beforeAll(async () => {
  await resetDB();
  adminToken = `Bearer ${fakeAdminToken()}`;
  userToken = `Bearer ${fakeUserToken()}`;
});

test("should allow admin to add a car", async () => {
  const res = await request(app)
    .post("/cars")
    .set("Authorization", adminToken)
    .send({
      plateNumber: "MH12AB9999",
      make: "Honda",
      model: "City",
      type: "Sedan",
      pricePerDay: 2000,
      city: "Pune"
    });

  expect(res.status).toBe(201);
  expect(res.body.car).toHaveProperty("id");
});

test("should prevent non-admin from adding a car", async () => {
  const res = await request(app)
    .post("/cars")
    .set("Authorization", userToken)
    .send({
      plateNumber: "MH12CD8888",
      make: "Toyota",
      model: "Corolla",
      type: "Sedan",
      pricePerDay: 1800,
      city: "Delhi"
    });

  expect(res.status).toBe(403);
  expect(res.body.message).toMatch(/Access denied/i);
});

test("should get all cars", async () => {
  const res = await request(app).get("/cars");
  expect(res.status).toBe(200);
  expect(res.body.cars.length).toBeGreaterThanOrEqual(1);
});

test("should get car by ID", async () => {
  const res = await request(app)
    .get("/cars/1")
    .set("Authorization", userToken);
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty("id", 1);
});
