const test = require("node:test");
const assert = require("node:assert/strict");
const { getResponse } = require("./app");

test("Home route should return success", () => {
    const result = getResponse("/");
    assert.equal(result.status, 200);
    assert.equal(result.body.message, "Hello! Jenkins CI/CD Pipeline is working!");
});

test("Health route should return OK", () => {
    const result = getResponse("/health");
    assert.equal(result.status, 200);
    assert.equal(result.body.status, "OK");
    assert.equal(result.body.message, "Application is healthy");
});
