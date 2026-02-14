(function() {
      // ---------- Canvas частицы (сердечки) ----------
      const canvas = document.getElementById('canvas');
      const ctx = canvas.getContext('2d');
      let width, height;
      let particles = [];
      let mouseX = 0, mouseY = 0;

      function initParticles() {
        const particleCount = 120;
        particles = [];
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 12 + 4,
            speedY: Math.random() * 0.6 + 0.1,
            speedX: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.6 + 0.2,
            color: `rgba(255, ${Math.floor(100 + Math.random() * 100)}, 180, ${Math.random() * 0.5 + 0.3})`,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02
          });
        }
      }

      function drawHearts() {
        ctx.clearRect(0, 0, width, height);
        
        // Рисуем частицы
        particles.forEach(p => {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#ff69b4';
          ctx.shadowBlur = 10;
          
          // Форма сердца
          ctx.beginPath();
          ctx.moveTo(0, p.size * 0.2);
          ctx.bezierCurveTo(
            -p.size * 0.6, -p.size * 0.3,
            -p.size * 0.3, -p.size * 0.6,
            0, -p.size * 0.3
          );
          ctx.bezierCurveTo(
            p.size * 0.3, -p.size * 0.6,
            p.size * 0.6, -p.size * 0.3,
            0, p.size * 0.2
          );
          ctx.closePath();
          ctx.fill();
          
          ctx.restore();

          // Движение
          p.y += p.speedY;
          p.x += p.speedX;
          p.rotation += p.rotationSpeed;

          // Притяжение к мыши
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            p.x += dx * 0.02;
            p.y += dy * 0.02;
          }

          // Возврат наверх
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;
        });
        
        requestAnimationFrame(drawHearts);
      }

      function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initParticles();
      }

      window.addEventListener('resize', resizeCanvas);
      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });
      
      resizeCanvas();
      drawHearts();

      // ---------- Параллакс эффект ----------
      const parallaxLayers = document.querySelectorAll('.parallax-layer');

      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const scrollX = window.scrollX;
        
        parallaxLayers.forEach((layer, index) => {
          const speed = (index + 1) * 0.05;
          layer.style.transform = `translateY(${scrollY * speed}px) translateX(${scrollY * (speed - 0.03)}px)`;
        });
      });

      // ---------- Прогресс бар навигации ----------
      const progressBar = document.getElementById('progressBar');

      window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight;
        const clientHeight = document.documentElement.clientHeight;
        const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100;
        progressBar.style.width = scrolled + '%';
      });

      // ---------- Анимация появления при скролле ----------
      const fadeElements = document.querySelectorAll('.fade-in');
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      fadeElements.forEach(el => observer.observe(el));

      // ---------- Интерактивная кнопка с сердечками ----------
      const heartButton = document.getElementById('heartButton');
      const surpriseMsg = document.getElementById('surpriseMessage');
      const floatingHeartsCanvas = document.getElementById('floating-hearts');
      const heartCtx = floatingHeartsCanvas.getContext('2d');

      let hearts = [];
      
function createHeart(x, y) {
    hearts.push({
        x: x + (Math.random() - 0.5) * 40, // Разброс по горизонтали
        y: y,
        size: Math.random() * 15 + 12, // Больше размер
        speedY: -Math.random() * 5 - 3, // Выше и быстрее вверх
        speedX: (Math.random() - 0.5) * 6, // Больше разброс по горизонтали
        opacity: 1,
        rotation: Math.random() * Math.PI * 2,
        color: `rgba(255, ${Math.floor(80 + Math.random() * 120)}, ${Math.floor(150 + Math.random() * 50)}, 1)` // Ярче цвет
    });
}

      function animateHearts() {
        heartCtx.clearRect(0, 0, floatingHeartsCanvas.width, floatingHeartsCanvas.height);
        
        hearts = hearts.filter(heart => heart.opacity > 0.1);
        
        hearts.forEach(heart => {
          heartCtx.save();
          heartCtx.translate(heart.x, heart.y);
          heartCtx.rotate(heart.rotation);
          heartCtx.globalAlpha = heart.opacity;
          heartCtx.fillStyle = `rgba(255, ${Math.floor(100 + Math.random() * 100)}, 180, ${heart.opacity})`;
          heartCtx.shadowColor = '#ff69b4';
          heartCtx.shadowBlur = 10;
          
          heartCtx.beginPath();
          heartCtx.moveTo(0, heart.size * 0.2);
          heartCtx.bezierCurveTo(
            -heart.size * 0.6, -heart.size * 0.3,
            -heart.size * 0.3, -heart.size * 0.6,
            0, -heart.size * 0.3
          );
          heartCtx.bezierCurveTo(
            heart.size * 0.3, -heart.size * 0.6,
            heart.size * 0.6, -heart.size * 0.3,
            0, heart.size * 0.2
          );
          heartCtx.closePath();
          heartCtx.fill();
          
          heartCtx.restore();
          
          heart.y += heart.speedY;
          heart.x += heart.speedX;
          heart.speedY += 0.1; // гравитация
          heart.opacity -= 0.02;
          heart.rotation += 0.1;
        });
        
        requestAnimationFrame(animateHearts);
      }

    heartButton.addEventListener('click', (e) => {
        const rect = heartButton.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top + 30; // Смещаем точку создания вниз на 30px
        
        // Создаём больше сердечек для эффектного фонтана
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                createHeart(x, y);
            }, i * 30); // Уменьшаем задержку для более плотного фонтана
        }
        
        surpriseMsg.innerText = 'Фонтан из сердечек, который я смог сделать.........';
        surpriseMsg.style.opacity = '1';
        surpriseMsg.style.color = '#ffb6c1';
        surpriseMsg.style.textShadow = '0 0 20px #ff1493, 0 0 40px #ff69b4';
        surpriseMsg.style.animation = 'pulse-glow 2s infinite';
        
        heartButton.style.transform = 'scale(1.15)';
        heartButton.style.boxShadow = '0 0 30px rgba(255, 105, 180, 0.8)';
        setTimeout(() => {
            heartButton.style.transform = '';
            heartButton.style.boxShadow = '';
        }, 300);
    });

      // Resize canvas для сердечек
      function resizeHeartsCanvas() {
        floatingHeartsCanvas.width = floatingHeartsCanvas.offsetWidth;
        floatingHeartsCanvas.height = floatingHeartsCanvas.offsetHeight;
      }

      window.addEventListener('resize', resizeHeartsCanvas);
      resizeHeartsCanvas();
      animateHearts();

      // ---------- Магазин подарков ----------
      const giftCards = document.querySelectorAll('.gift-card');
      const cartItems = document.getElementById('cartItems');
      const totalCount = document.getElementById('totalCount');
      const confirmBtn = document.getElementById('confirmBtn');
      let selectedGifts = [];

      giftCards.forEach(card => {
        card.addEventListener('click', () => {
          const giftName = card.getAttribute('data-name');
          
          if (card.classList.contains('selected')) {
            card.classList.remove('selected');
            selectedGifts = selectedGifts.filter(g => g !== giftName);
          } else {
            card.classList.add('selected');
            selectedGifts.push(giftName);
          }
          
          updateCart();
        });
      });

      function updateCart() {
        if (selectedGifts.length === 0) {
          cartItems.innerHTML = '<p style="color: rgba(255,255,255,0.6);">Пока ничего не выбрано...</p>';
          totalCount.textContent = '0 подарков';
        } else {
          cartItems.innerHTML = selectedGifts.map(gift => 
            `<span class="cart-item">${gift}</span>`
          ).join('');
          totalCount.textContent = `${selectedGifts.length} подарк${getGiftEnding(selectedGifts.length)}`;
        }
      }

      function getGiftEnding(count) {
        if (count >= 11 && count <= 14) return 'ов';
        const lastDigit = count % 10;
        if (lastDigit === 1) return '';
        if (lastDigit >= 2 && lastDigit <= 4) return 'а';
        return 'ов';
      }

      confirmBtn.addEventListener('click', () => {
        if (selectedGifts.length === 0) {
          alert('Поля, выбери хотя бы один подарок! ❤️');
          return;
        }
        
        const giftsText = selectedGifts.join(', ');
        alert(`Отличный выбор, Поля! ❤️\n\nТы выбрала: ${giftsText}\n\nСегодня исполняем все твои желания!`);
      });

      // ---------- Плавная прокрутка к секциям ----------
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          const target = document.querySelector(targetId);
          
          if (target) {
            const offset = 80; // отступ для фиксированного прогресс-бара
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        });
      });

      // ---------- Автоматическая навигация при скролле ----------
      const sections = document.querySelectorAll('section');
      let currentSection = 'hero';

      window.addEventListener('scroll', () => {
        let closestSection = 'hero';
        let minDistance = Infinity;
        
        sections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          const scrollPosition = window.scrollY + window.innerHeight / 2;
          
          if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
            const distance = Math.abs(scrollPosition - (sectionTop + sectionHeight / 2));
            if (distance < minDistance) {
              minDistance = distance;
              closestSection = section.id;
            }
          }
        });
        
        if (closestSection !== currentSection) {
          currentSection = closestSection;
          // Можно добавить индикацию текущей секции
        }
      });

      // ---------- Анимация заголовка при загрузке ----------
      window.addEventListener('load', () => {
        setTimeout(() => {
          document.getElementById('heroTitle').classList.add('show');
        }, 300);
      });

    })();