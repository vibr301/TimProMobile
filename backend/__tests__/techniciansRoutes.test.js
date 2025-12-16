import { jest } from '@jest/globals';
import express from 'express';
import request from 'supertest';

// Mock ESM avant imports dynamiques
jest.unstable_mockModule('../controllers/techniciansController.js', () => ({
  GetAllUsers: jest.fn((req, res) => res.status(200).json([{ id: 1, nom: 'Test' }])),
  RegisterPeople: jest.fn((req, res) => res.status(201).json({ id: 2, ...req.body })),
  LoginPeople: jest.fn((req, res) => res.status(200).json({ token: 'fake-jwt', userId: 2 })),
  GetPeopleById: jest.fn((req, res) => res.status(200).json({ id: req.params.id })),
  UpdatePeople: jest.fn((req, res) => res.status(200).json({ id: req.params.id, ...req.body })),
  DeletePeopleById: jest.fn((req, res) => res.status(204).send())
}));

let GetAllUsers,
  RegisterPeople,
  LoginPeople,
  GetPeopleById,
  UpdatePeople,
  DeletePeopleById,
  router,
  app;

beforeAll(async () => {
  ({
    GetAllUsers,
    RegisterPeople,
    LoginPeople,
    GetPeopleById,
    UpdatePeople,
    DeletePeopleById
  } = await import('../controllers/techniciansController.js'));
  router = (await import('../routes/techniciansRoutes.js')).default;
  app = express();
  app.use(express.json());
  app.use('/', router);
});

describe('Technicians Routes', () => {
  test('GET /get-peoples', async () => {
    const res = await request(app).get('/get-peoples');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(GetAllUsers).toHaveBeenCalledTimes(1);
  });

  test('POST /register', async () => {
    const payload = { nom: 'Alice', email: 'a@test.io' };
    const res = await request(app).post('/register').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.nom).toBe('Alice');
    expect(RegisterPeople).toHaveBeenCalledTimes(1);
  });

  test('POST /login', async () => {
    const res = await request(app).post('/login').send({ email: 'a@test.io', password: 'xxx' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(LoginPeople).toHaveBeenCalledTimes(1);
  });

  test('GET /get-people/:id', async () => {
    const res = await request(app).get('/get-people/123');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('123');
    expect(GetPeopleById).toHaveBeenCalledTimes(1);
  });

  test('PUT /update-people/:id', async () => {
    const res = await request(app).put('/update-people/42').send({ nom: 'MAJ' });
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('42');
    expect(res.body.nom).toBe('MAJ');
    expect(UpdatePeople).toHaveBeenCalledTimes(1);
  });

  test('DELETE /delete-people/:id', async () => {
    const res = await request(app).delete('/delete-people/77');
    expect(res.status).toBe(204);
    expect(DeletePeopleById).toHaveBeenCalledTimes(1);
  });
});
