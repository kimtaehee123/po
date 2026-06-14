import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      decay: number;
    }[] = [];

    const colors = ['#4a7c59', '#78a886', '#705c30', '#c4a66a', '#8ecf9e'];
    let mouse = { x: -2000, y: -2000, isHovering: false };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // 마우스를 움직일 때마다 고품격 파티클 무지개 발산
      const spawnCount = mouse.isHovering ? 3 : 1;
      for (let i = 0; i < spawnCount; i++) {
        const randAngle = Math.random() * Math.PI * 2;
        const randForce = Math.random() * 2 + 0.5;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 4 + 2,
          speedX: Math.cos(randAngle) * randForce,
          speedY: Math.sin(randAngle) * randForce,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: Math.random() * 0.01 + 0.005,
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target?.closest('button, a, input, .interactive-trigger')) {
        mouse.isHovering = true;
      } else {
        mouse.isHovering = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 마우스 주변의 은은하고 품격있는 엠비언트 오가닉 녹색 빛 (Spotlight Effect)
      if (mouse.x > -1000) {
        const radRadius = mouse.isHovering ? 280 : 180;
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          radRadius
        );
        gradient.addColorStop(0, 'rgba(74, 124, 89, 0.06)');
        gradient.addColorStop(0.5, 'rgba(74, 124, 89, 0.02)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // 파티클 렌더
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.speedX *= 0.98;
        p.speedY *= 0.98;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          i--;
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
    />
  );
}
