const ballPhysics = {
  advance(ball, width, height, distance) {
    let x = ball.x + ball.dx * distance;
    let y = ball.y + ball.dy * distance;
    let dx = ball.dx;
    let dy = ball.dy;
    let bounced = false;
    const min = ball.radius;
    const maxX = width - ball.radius;
    const maxY = height - ball.radius;

    if (x >= maxX && dx > 0) {
      x = 2 * maxX - x;
      dx = -dx;
      bounced = true;
    } else if (x <= min && dx < 0) {
      x = 2 * min - x;
      dx = -dx;
      bounced = true;
    }
    if (y >= maxY && dy > 0) {
      y = 2 * maxY - y;
      dy = -dy;
      bounced = true;
    } else if (y <= min && dy < 0) {
      y = 2 * min - y;
      dy = -dy;
      bounced = true;
    }
    return { ...ball, x, y, dx, dy, bounced };
  },
};

if (typeof module !== "undefined") module.exports = ballPhysics;
