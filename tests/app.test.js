const request = require("supertest");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.status(200).send("API OK");
});

describe("API Test", () => {

  test("GET / should return 200", async () => {

    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe("API OK");

  });

});