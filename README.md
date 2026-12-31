# Bouncing ball playground

An interactive HTML canvas demo for exploring animation and collisions.

**[Play online](https://anshuman-srivastava.github.io/BouncingBall/)**

## Run locally

Open `index.html` in a modern browser; no server or installation is required. Adjust speed and radius, pause or resume, and reset the ball's position. The ball changes color when it reaches an edge. Reset preserves the selected settings.

The animation starts paused if the browser reports a preference for reduced motion. You can still start it with **Play**.

## Tests

Install Node.js 18 or newer and run from the repository root:

```powershell
node --test tests\physics.test.cjs
```

## License

The project is available under the [MIT License](LICENSE).
