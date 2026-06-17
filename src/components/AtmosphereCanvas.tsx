import { useEffect, useRef } from "react";

interface Particle {
  id: number;
  type: "snowflake" | "balloon";
  x: number;
  y: number;
  size: number; // for snowflakes
  width?: number; // for balloons
  height?: number; // for balloons
  speedY: number;
  speedX: number;
  angle: number;
  spinSpeed: number;
  opacity: number;
  colorH?: number; // HSL color elements
  colorS?: number;
  colorL?: number;
  phase: number;
  phaseSpeed: number;
}

interface AtmosphereCanvasProps {
  snowflakeTrigger: number;
  balloonTrigger: number;
  theme: "light" | "dark";
  onStatusUpdate?: (status: {
    snowActive: boolean;
    balloonActive: boolean;
    snowRemaining: number;
    balloonRemaining: number;
    particleCount: number;
  }) => void;
}

export default function AtmosphereCanvas({
  snowflakeTrigger,
  balloonTrigger,
  theme,
  onStatusUpdate,
}: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Keep trigger references to detect increments
  const prevSnowflakeTrigger = useRef(snowflakeTrigger);
  const prevBalloonTrigger = useRef(balloonTrigger);

  // Session time remaining
  const snowflakeSpanRemaining = useRef(0);
  const balloonSpanRemaining = useRef(0);

  // Particle tracking
  const particles = useRef<Particle[]>([]);
  const nextParticleId = useRef(0);

  const BALLOON_PALETTES = [
    { h: 215, s: 25, l: 52 }, // Slate Blue
    { h: 350, s: 25, l: 62 }, // Dusty Rose
    { h: 140, s: 15, l: 52 }, // Sage Green
    { h: 36,  s: 35, l: 56 }, // Champagne Gold
    { h: 265, s: 22, l: 56 }, // Muted Purple
    { h: 18,  s: 30, l: 55 },  // Warm Terracotta
  ];

  // Detect Trigger changes
  useEffect(() => {
    if (snowflakeTrigger > prevSnowflakeTrigger.current) {
      snowflakeSpanRemaining.current = 5000; // 5 seconds
      prevSnowflakeTrigger.current = snowflakeTrigger;
    }
  }, [snowflakeTrigger]);

  useEffect(() => {
    if (balloonTrigger > prevBalloonTrigger.current) {
      balloonSpanRemaining.current = 5000; // 5 seconds
      prevBalloonTrigger.current = balloonTrigger;
    }
  }, [balloonTrigger]);

  // Main Canvas Setup and Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize handler
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(document.body);

    window.addEventListener("resize", updateSize);

    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      // Update Session Timers
      if (snowflakeSpanRemaining.current > 0) {
        snowflakeSpanRemaining.current = Math.max(0, snowflakeSpanRemaining.current - deltaTime);
      }
      if (balloonSpanRemaining.current > 0) {
        balloonSpanRemaining.current = Math.max(0, balloonSpanRemaining.current - deltaTime);
      }

      // Spawning snowflakes (medium size)
      if (snowflakeSpanRemaining.current > 0) {
        // Spawn relative to frame rate or time elapsed (e.g. 1 snowflake every ~80ms)
        if (Math.random() < 0.15) {
          particles.current.push({
            id: nextParticleId.current++,
            type: "snowflake",
            x: Math.random() * canvas.width,
            y: -20, // Start just above screen
            size: 7 + Math.random() * 5, // Medium size: radius 7px to 12px (diameter 14px to 24px)
            speedY: 1.2 + Math.random() * 1.5, // Natural slow fall
            speedX: 0,
            angle: Math.random() * Math.PI * 2,
            spinSpeed: (Math.random() - 0.5) * 0.015,
            opacity: 0.45 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
            phaseSpeed: 0.01 + Math.random() * 0.015,
          });
        }
      }

      // Spawning balloons (medium size)
      if (balloonSpanRemaining.current > 0) {
        // Spawn one balloon every ~250ms
        if (Math.random() < 0.06) {
          const palette = BALLOON_PALETTES[Math.floor(Math.random() * BALLOON_PALETTES.length)];
          particles.current.push({
            id: nextParticleId.current++,
            type: "balloon",
            x: 50 + Math.random() * (canvas.width - 100),
            y: canvas.height + 60, // Start just below screen
            size: 0,
            width: 28 + Math.random() * 8,  // Medium size: width 28px to 36px
            height: 38 + Math.random() * 10, // Medium size: height 38px to 48px
            speedY: -(1.0 + Math.random() * 1.4), // Float upwards
            speedX: 0,
            angle: (Math.random() - 0.5) * 0.1, // Slight tilt
            spinSpeed: (Math.random() - 0.5) * 0.005,
            opacity: 0.85 + Math.random() * 0.12,
            colorH: palette.h,
            colorS: palette.s,
            colorL: palette.l,
            phase: Math.random() * Math.PI * 2,
            phaseSpeed: 0.008 + Math.random() * 0.012,
          });
        }
      }

      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render & Update Particles
      particles.current = particles.current.filter((p) => {
        if (p.type === "snowflake") {
          // Update physics
          p.y += p.speedY;
          p.phase += p.phaseSpeed;
          // Sway back and forth using sine
          p.x += Math.sin(p.phase) * 0.7;
          p.angle += p.spinSpeed;

          // Drawing snowflake
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          
          if (theme === "light") {
            // Highly visible sky blue/ice tint with subtle slate drop-shadow
            ctx.strokeStyle = `rgba(14, 165, 233, ${p.opacity * 0.95})`; // sky-500 line
            ctx.shadowColor = "rgba(15, 23, 42, 0.25)";
            ctx.shadowBlur = 4;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 1;
          } else {
            // High brightness white crystal with ice-glowing stroke
            ctx.strokeStyle = `rgba(255, 255, 255, ${p.opacity * 0.95})`;
            ctx.shadowColor = "rgba(56, 189, 248, 0.55)"; 
            ctx.shadowBlur = 5;
          }
          
          ctx.lineWidth = 1.8;
          ctx.lineCap = "round";

          // Draw the beautiful 6-branch asterisk crystal
          for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -p.size);
            ctx.stroke();

            // Intersecting branches for detailed crystal structure
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 0.5);
            ctx.lineTo(-p.size * 0.25, -p.size * 0.7);
            ctx.moveTo(0, -p.size * 0.5);
            ctx.lineTo(p.size * 0.25, -p.size * 0.7);
            ctx.stroke();

            ctx.rotate(Math.PI / 3);
          }
          ctx.restore();

          // Keep snowflake on screen
          return p.y <= canvas.height + 20;
        } else {
          // Update balloon physics
          p.y += p.speedY; // Negative speedY, floats up
          p.phase += p.phaseSpeed;
          // Sway left and right
          p.x += Math.sin(p.phase) * 1.1;
          p.angle += p.spinSpeed;

          const w = p.width || 32;
          const h = p.height || 42;
          const bh = p.colorH ?? 215;
          const bs = p.colorS ?? 25;
          const bl = p.colorL ?? 52;

          ctx.save();
          
          // Draw Balloon String under the body
          ctx.beginPath();
          ctx.strokeStyle = "rgba(110, 125, 145, 0.35)";
          ctx.lineWidth = 1.2;
          ctx.moveTo(p.x, p.y + h / 2 + 5);
          
          // String sway geometry using wave math
          const cpX = p.x + Math.sin(p.phase * 1.5) * 12;
          const endX = p.x + Math.sin(p.phase * 0.8) * 4;
          ctx.quadraticCurveTo(cpX, p.y + h / 2 + 25, endX, p.y + h / 2 + 50);
          ctx.stroke();

          // Create a 3D satin-finished gradient
          const rGrd = ctx.createRadialGradient(
            p.x - w * 0.18,
            p.y - h * 0.18,
            0,
            p.x,
            p.y,
            Math.max(w, h) * 0.65
          );
          
          // Specular high glare, principal hue and ambient undertone
          rGrd.addColorStop(0, `hsl(${bh}, ${bs}%, 94%)`);
          rGrd.addColorStop(0.2, `hsl(${bh}, ${bs}%, ${bl + 8}%)`);
          rGrd.addColorStop(0.65, `hsl(${bh}, ${bs}%, ${bl}%)`);
          rGrd.addColorStop(1, `hsl(${bh}, ${bs}%, ${bl - 16}%)`);

          ctx.fillStyle = rGrd;
          ctx.globalAlpha = p.opacity;

          // Balloon egg shape logic (bezier boundary)
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - h / 2);
          ctx.bezierCurveTo(p.x + w / 2, p.y - h / 2, p.x + w / 2, p.y + h * 0.1, p.x + w * 0.08, p.y + h / 2);
          ctx.lineTo(p.x - w * 0.08, p.y + h / 2);
          ctx.bezierCurveTo(p.x - w / 2, p.y + h * 0.1, p.x - w / 2, p.y - h / 2, p.x, p.y - h / 2);
          ctx.closePath();
          ctx.fill();

          // Small triangle knot at base of balloon
          ctx.beginPath();
          ctx.fillStyle = `hsl(${bh}, ${bs}%, ${bl - 12}%)`;
          ctx.moveTo(p.x, p.y + h / 2 - 2);
          ctx.lineTo(p.x - 5, p.y + h / 2 + 5);
          ctx.lineTo(p.x + 5, p.y + h / 2 + 5);
          ctx.closePath();
          ctx.fill();

          // Subtle reflective shine specular crescent
          ctx.beginPath();
          ctx.ellipse(
            p.x - w * 0.22,
            p.y - h * 0.2,
            w * 0.12,
            h * 0.08,
            Math.PI / 4,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
          ctx.fill();

          ctx.restore();

          // Keep balloon on screen (allow string to clear completely)
          return p.y >= -100;
        }
      });

      // Report stats back to parent
      if (onStatusUpdate) {
        onStatusUpdate({
          snowActive: snowflakeSpanRemaining.current > 0,
          balloonActive: balloonSpanRemaining.current > 0,
          snowRemaining: Math.ceil(snowflakeSpanRemaining.current / 100) / 10, // rounded decimal
          balloonRemaining: Math.ceil(balloonSpanRemaining.current / 100) / 10,
          particleCount: particles.current.length,
        });
      }

      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, [onStatusUpdate]);

  return (
    <canvas
      id="atmospheric-canvas"
      ref={canvasRef}
      className="absolute inset-0 block w-full h-full pointer-events-none z-10"
      style={{ mixBlendMode: "normal" }}
    />
  );
}
