import React, { useEffect, useRef } from "react";

const FireworksBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let fireworks = [];
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Firework {
      constructor(x, y, targetY, color) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.color = color;
        this.speed = 6;
        this.particles = [];
      }

      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          this.explode();
          return true;
        }
        return false;
      }

      explode() {
        for (let i = 0; i < 50; i++) {
          particles.push(
            new Particle(this.x, this.y, this.color)
          );
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.alpha = 1;
        this.size = Math.random() * 3 + 1;
        const angle = Math.random() * 2 * Math.PI;
        const speed = Math.random() * 4 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.05;
        this.alpha -= 0.015;
        return this.alpha <= 0;
      }

      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    function randomColor() {
      const colors = ["#ff4b5c", "#ffeb3b", "#00e676", "#2196f3", "#ff9100"];
      return colors[Math.floor(Math.random() * colors.length)];
    }

    const loop = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.05) {
        fireworks.push(
          new Firework(
            Math.random() * canvas.width,
            canvas.height,
            Math.random() * (canvas.height / 2),
            randomColor()
          )
        );
      }

      fireworks = fireworks.filter((f) => {
        f.draw();
        return !f.update();
      });

      particles = particles.filter((p) => {
        p.draw();
        return !p.update();
      });

      requestAnimationFrame(loop);
    };
    loop();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
  ref={canvasRef}
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
    pointerEvents: "none",
    background: "transparent",
    mixBlendMode: "screen",
  }}
/>
  );
};

export default FireworksBackground;
