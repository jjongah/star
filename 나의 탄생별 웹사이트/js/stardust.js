    // 배경 별가루 낙하 애니메이션 (메인 페이지와 통일)
    const canvas = document.getElementById('stardust-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Stardust {
      constructor() {
        this.reset(true);
      }
      reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : -10;
        this.size = Math.random() * 2.2 + 0.5;
        this.speedY = Math.random() * 0.8 + 0.25;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.alpha = Math.random() * 0.8 + 0.2;
        this.twinkleSpeed = Math.random() * 0.02 + 0.005;
        this.color = Math.random() > 0.25 ? '255, 255, 255' : '255, 209, 102';
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.alpha += Math.sin(Date.now() * this.twinkleSpeed) * 0.01;
        if (this.y > canvas.height + 10) this.reset(false);
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${Math.max(0.1, Math.min(1, this.alpha))})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${this.color}, 0.8)`;
        ctx.fill();
      }
    }

    function initStardust() {
      particles = [];
      const count = Math.min(110, Math.floor(window.innerWidth / 12));
      for (let i = 0; i < count; i++) particles.push(new Stardust());
    }

    function animateStardust() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animateStardust);
    }

    initStardust();
    animateStardust();