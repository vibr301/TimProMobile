import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";

jest.unstable_mockModule("../controllers/companyController.js", () => ({
  GetAllCompanies: jest.fn((req, res) => res.status(200).json([{ id: 1 }])),
  RegisterCompany: jest.fn((req, res) => res.status(201).json({ id: 2, ...req.body })),
  LoginCompany: jest.fn((req, res) => res.status(200).json({ token: "company-token", companyId: 2 })),
  GetCompanyById: jest.fn((req, res) => res.status(200).json({ id: req.params.id })),
  UpdateCompany: jest.fn((req, res) => res.status(200).json({ id: req.params.id, ...req.body })),
  DeleteCompany: jest.fn((req, res) => res.status(204).send())
}));

let GetAllCompanies,
  RegisterCompany,
  LoginCompany,
  GetCompanyById,
  UpdateCompany,
  DeleteCompany,
  router,
  app;

beforeAll(async () => {
  ({
    GetAllCompanies,
    RegisterCompany,
    LoginCompany,
    GetCompanyById,
    UpdateCompany,
    DeleteCompany
  } = await import("../controllers/companyController.js"));
  router = (await import("../routes/companyRoutes.js")).default;
  app = express();
  app.use(express.json());
  app.use("/", router);
});

describe("Company Routes", () => {
  test("GET /get-companies", async () => {
    const r = await request(app).get("/get-companies");
    expect(r.status).toBe(200);
    expect(GetAllCompanies).toHaveBeenCalled();
  });

  test("POST /register", async () => {
    const r = await request(app).post("/register").send({ name: "Corp" });
    expect(r.status).toBe(201);
    expect(r.body.name).toBe("Corp");
    expect(RegisterCompany).toHaveBeenCalled();
  });

  test("POST /login", async () => {
    const r = await request(app).post("/login").send({ email: "c@corp.io", password: "x" });
    expect(r.status).toBe(200);
    expect(r.body.token).toBeDefined();
    expect(LoginCompany).toHaveBeenCalled();
  });

  test("GET /get-company/:id", async () => {
    const r = await request(app).get("/get-company/7");
    expect(r.status).toBe(200);
    expect(r.body.id).toBe("7");
    expect(GetCompanyById).toHaveBeenCalled();
  });

  test("PUT /update-company/:id", async () => {
    const r = await request(app).put("/update-company/9").send({ name: "New" });
    expect(r.status).toBe(200);
    expect(r.body.id).toBe("9");
    expect(UpdateCompany).toHaveBeenCalled();
  });

  test("DELETE /:id", async () => {
    const r = await request(app).delete("/9");
    expect(r.status).toBe(204);
    expect(DeleteCompany).toHaveBeenCalled();
  });
});
