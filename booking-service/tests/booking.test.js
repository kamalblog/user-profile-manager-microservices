
import { jest } from "@jest/globals";
import request from "supertest";
import app from "../server.js";
import { resetDB, fakeUserToken } from "./testHelpers.js";


const mockAxios = { get: jest.fn() };
await jest.unstable_mockModule("axios", () => mockAxios);
const axios = (await import("axios")).default;

let token;

beforeAll(async () => {
  await resetDB();
  token = `Bearer ${fakeUserToken()}`;
});

beforeEach(() => {
  mockAxios.get.mockImplementation((url) => {
    if (url.includes("/cars/")) {
      return Promise.resolve({ data: { id: 1, name: "Honda City", available: true } });
    }
    if (url.includes("/auth/")) {
      return Promise.resolve({ data: { id: 1, name: "Kamal", email: "kamal@mail.com" } });
    }
    return Promise.reject(new Error("Unknown API"));
  });
});

test("should create booking successfully", async () => {
  const res = await request(app)
    .post("/bookings")
    .set("Authorization", token)
    .send({
      carId: 1,
      startDate: "2025-12-01",
      endDate: "2025-12-05",
    });
  expect(res.status).toBe(201);
  expect(res.body.booking).toHaveProperty("id");
});
