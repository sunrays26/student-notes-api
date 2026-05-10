const request = require("supertest");
const app = require("../server");

test("Home route works", async () => {

  const response = await request(app).get("/");

  expect(response.statusCode).toBe(200);
});