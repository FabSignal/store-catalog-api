import { describe, test, expect, beforeAll } from "vitest";
import request from "supertest";
import "dotenv/config";
import app from "../index.js";

let token;
let productId;

beforeAll(async () => {
  const loginResponse = await request(app).post("/auth/login").send({
    email: process.env.AUTH_EMAIL,
    password: process.env.AUTH_PASSWORD,
  });

  token = loginResponse.body.token;
});

describe("CRUD /api/products", () => {
  test("POST /auth/login debe devolver un token", async () => {
    const response = await request(app).post("/auth/login").send({
      email: process.env.AUTH_EMAIL,
      password: process.env.AUTH_PASSWORD,
    });

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  test("GET /api/products sin token debe responder 401", async () => {
    const response = await request(app).get("/api/products");

    expect(response.status).toBe(401);
  });

  test("GET /api/products debe devolver un array con token", async () => {
    const response = await request(app)
      .get("/api/products")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("POST /api/products/create debe crear un producto", async () => {
    const response = await request(app)
      .post("/api/products/create")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Producto test CRUD",
        description: "Producto creado desde test automatizado",
        price: 1000,
        category: "Test",
        stock: 10,
        active: true,
      });

    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe("Producto test CRUD");
    expect(response.body.price).toBe(1000);
    expect(response.body.category).toBe("Test");
    expect(response.body.stock).toBe(10);

    productId = response.body.id;
  });

  test("POST /api/products/create debe responder 400 con datos inválidos", async () => {
    const response = await request(app)
      .post("/api/products/create")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Producto inválido",
      });

    expect(response.status).toBe(400);
  });

  test("GET /api/products/:id debe devolver el producto creado", async () => {
    const response = await request(app)
      .get(`/api/products/${productId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(productId);
    expect(response.body.name).toBe("Producto test CRUD");
  });

  test("PUT /api/products/:id debe actualizar el producto", async () => {
    const response = await request(app)
      .put(`/api/products/${productId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Producto test actualizado",
        price: 2000,
        stock: 5,
      });

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(productId);
    expect(response.body.name).toBe("Producto test actualizado");
    expect(response.body.price).toBe(2000);
    expect(response.body.stock).toBe(5);
  });

  test("DELETE /api/products/:id debe eliminar el producto", async () => {
    const response = await request(app)
      .delete(`/api/products/${productId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

  test("GET /api/products/:id debe responder 404 luego de eliminar", async () => {
    const response = await request(app)
      .get(`/api/products/${productId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(404);
  });
});

describe("Rutas desconocidas", () => {
  test("GET /ruta-inexistente debe responder 404", async () => {
    const response = await request(app).get("/ruta-inexistente");

    expect(response.status).toBe(404);
  });
});
