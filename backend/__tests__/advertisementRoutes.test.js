import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";

jest.unstable_mockModule("../controllers/advertisementController.js", () => ({
  GetAllAdvertisement: jest.fn((req, res) => res.status(200).json([{ id: 1 }])),
  GetAdvertisementById: jest.fn((req, res) => res.status(200).json({ id: req.params.id })),
  GetAdvertisementByTitle: jest.fn((req, res) => res.status(200).json({ title: req.params.title })),
  GetAdvertisementByCompanyId: jest.fn((req, res) => res.status(200).json([{ company: req.params.companyid }])),
  CreateAdvertisement: jest.fn((req, res) => res.status(201).json({ id: 99, ...req.body })),
  UpdateAdvertisement: jest.fn((req, res) => res.status(200).json({ id: req.params.id, ...req.body })),
  DeleteAdvertisement: jest.fn((req, res) => res.status(204).send())
}));

let GetAllAdvertisement,
  GetAdvertisementById,
  GetAdvertisementByTitle,
  GetAdvertisementByCompanyId,
  CreateAdvertisement,
  UpdateAdvertisement,
  DeleteAdvertisement,
  router,
  app;

beforeAll(async () => {
  ({
    GetAllAdvertisement,
    GetAdvertisementById,
    GetAdvertisementByTitle,
    GetAdvertisementByCompanyId,
    CreateAdvertisement,
    UpdateAdvertisement,
    DeleteAdvertisement
  } = await import("../controllers/advertisementController.js"));
  router = (await import("../routes/advertisementRoutes.js")).default;
  app = express();
  app.use(express.json());
  app.use("/", router);
});

describe("Advertisement Routes", () => {
  test("GET /all", async () => {
    const r = await request(app).get("/all");
    expect(r.status).toBe(200);
    expect(Array.isArray(r.body)).toBe(true);
    expect(GetAllAdvertisement).toHaveBeenCalled();
  });

  test("GET /title/:title", async () => {
    const r = await request(app).get("/title/dev");
    expect(r.status).toBe(200);
    expect(r.body.title).toBe("dev");
    expect(GetAdvertisementByTitle).toHaveBeenCalled();
  });

  test("GET /company/:companyid", async () => {
    const r = await request(app).get("/company/55");
    expect(r.status).toBe(200);
    expect(Array.isArray(r.body)).toBe(true);
    expect(GetAdvertisementByCompanyId).toHaveBeenCalled();
  });

  test("GET /:id", async () => {
    const r = await request(app).get("/123");
    expect(r.status).toBe(200);
    expect(r.body.id).toBe("123");
    expect(GetAdvertisementById).toHaveBeenCalled();
  });

  test("POST /create", async () => {
    const r = await request(app).post("/create").send({ title: "Nouvelle" });
    expect(r.status).toBe(201);
    expect(r.body.title).toBe("Nouvelle");
    expect(CreateAdvertisement).toHaveBeenCalled();
  });

  test("PUT /update/:id", async () => {
    const r = await request(app).put("/update/10").send({ title: "Edit" });
    expect(r.status).toBe(200);
    expect(r.body.id).toBe("10");
    expect(UpdateAdvertisement).toHaveBeenCalled();
  });

  test("DELETE /delete/:id", async () => {
    const r = await request(app).delete("/delete/10");
    expect(r.status).toBe(204);
    expect(DeleteAdvertisement).toHaveBeenCalled();
  });
});
