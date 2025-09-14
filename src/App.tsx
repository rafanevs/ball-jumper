import { useEffect, useRef } from "react";
import "./App.css";

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posRef = useRef({ x: 200, y: 150, r: 20, velY: 0 });
  const cenarioRef = useRef({ x: 0, vel: 1 });
  const spacePressedRef = useRef(false); // controla se a tecla Space está segurada

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let animationFrameId: number;
    

    function handleKeyDown (e: KeyboardEvent) {
      if (e.code === "Space" && !spacePressedRef.current) {
        posRef.current.velY = -5;
        spacePressedRef.current = true; // marca como pressionada
      }
    }
    function handleKeyUp(e: KeyboardEvent) {
      if (e.code === "Space") {
        spacePressedRef.current = false; // libera para o próximo puloasdasdadasdasq214331243244
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    function loop() {
      update();
      render(ctx);
      animationFrameId = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  function update() {
    const pos = posRef.current;
    const gravity = 0.1;
    const bounce = -0.5;

    pos.velY += gravity;
    pos.y  += pos.velY;

    // limitar ao chão e ao teto
    if (pos.y + pos.r > 570) {
      pos.y = 570 - pos.r;
      pos.velY *= bounce; // quica
    }
    if (pos.y - pos.r < 0) {
      pos.y = pos.r;
      pos.velY = 0;
    }

    const cenario = cenarioRef.current;
    cenario.x -= cenario.vel;

    if (cenario.x <= -800) {
      cenario.x = 0;
    }
  }

  function render(ctx: CanvasRenderingContext2D) {
    const pos = posRef.current;
    const cenario = cenarioRef.current;

    ctx.fillStyle = "#98b9ffff";
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // chão
    ctx.fillStyle = "#474747ff";
    ctx.fillRect(cenario.x, 540, 800, 60);
    ctx.fillRect(cenario.x + 800, 540, 800, 60);

    // linhas no chão
    ctx.fillStyle = "rgba(255, 251, 0, 1)";
    for (let i = 0; i < 800; i += 40) {
      ctx.fillRect(cenario.x + i, 570, 10, 5); 
      ctx.fillRect(cenario.x + 800 + i, 570, 10, 5);
    }

    ctx.beginPath();
    ctx.arc(pos.x, pos.y, pos.r, 0, Math.PI * 2);
    ctx.fillStyle = "#3b82f6";
    ctx.fill();
  }

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-lg font-semibold mb-2 text-white">Mover a bola</h2>
      <canvas
        ref={canvasRef} width={800} height={600}
        style={{ border: "2px solid #3b82f6", borderRadius: 8 }}
      />
    </div>
  );
}

export default App;
