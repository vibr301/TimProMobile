import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";

jest.unstable_mockModule("../controllers/adminController.js", () => ({
  RegisterAdmin: jest.fn((req, res) => res.status(201).json({ id: 1, ...req.body })),
  LoginAdmin: jest.fn((req, res) => res.status(200).json({ token: "admin-token", adminId: 1 }))
}));

let RegisterAdmin, LoginAdmin, router, app;

beforeAll(async () => {
  ({ RegisterAdmin, LoginAdmin } = await import("../controllers/adminController.js"));
  router = (await import("../routes/adminRoutes.js")).default;
  app = express();
  app.use(express.json());
  app.use("/", router);
});

describe("Admin Routes", () => {
  test("POST /register", async () => {
    const res = await request(app).post("/register").send({ email: "admin@test.io" });
    expect(res.status).toBe(201);
    expect(res.body.email).toBe("admin@test.io");
    expect(RegisterAdmin).toHaveBeenCalledTimes(1);
  });

  test("POST /login", async () => {
    const res = await request(app).post("/login").send({ email: "admin@test.io", password: "x" });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(LoginAdmin).toHaveBeenCalledTimes(1);
  });
});

