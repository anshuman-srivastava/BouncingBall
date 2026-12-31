const assert = require("node:assert/strict");
const { test } = require("node:test");
const { advance } = require("../physics.js");

test("moves without bouncing in open space", () => {
  const result = advance({ x: 40, y: 30, dx: 1, dy: 1, radius: 10 }, 100, 100, 5);
  assert.deepEqual([result.x, result.y, result.dx, result.dy, result.bounced], [45, 35, 1, 1, false]);
});

test("reflects overshoot and reverses direction at a corner", () => {
  const result = advance({ x: 88, y: 87, dx: 1, dy: 1, radius: 10 }, 100, 100, 5);
  assert.deepEqual([result.x, result.y, result.dx, result.dy, result.bounced], [87, 88, -1, -1, true]);
});

test("reflects at the top and left edges without leaving the canvas", () => {
  const result = advance({ x: 12, y: 13, dx: -1, dy: -1, radius: 10 }, 100, 100, 5);
  assert.deepEqual([result.x, result.y, result.dx, result.dy, result.bounced], [13, 12, 1, 1, true]);
});
