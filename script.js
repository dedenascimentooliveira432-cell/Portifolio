// ========== SMOOTH SCROLL & NAV ACTIVE ========== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      closeNav();
      updateActiveNav();
    }
  });
});

// ========== NAVBAR MOBILE TOGGLE ==========
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
});

function closeNav() {
  navMenu.classList.remove('active');
  navToggle.classList.remove('active');
}

// ========== UPDATE ACTIVE NAV LINK ==========
function updateActiveNav() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });
}

updateActiveNav();

// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

// Verificar se há preferência salva
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.body.classList.toggle('light-mode', savedTheme === 'light');
  updateThemeIcon();
} else if (prefersDark.matches) {
  document.body.classList.remove('light-mode');
} else {
  document.body.classList.add('light-mode');
}

// Atualizar ícone do tema
function updateThemeIcon() {
  const isLight = document.body.classList.contains('light-mode');
  themeToggle.textContent = isLight ? '🌙' : '☀️';
}

updateThemeIcon();

// Toggle tema ao clicar
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  updateThemeIcon();
});

// ========== SCROLL ANIMATION ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-category, .info-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'all 0.6s ease-out';
  observer.observe(el);
});

// ========== FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    // Simular envio (em produção, seria enviado para um servidor)
    console.log('Formulário enviado:', formData);
    
    // Mostrar mensagem de sucesso
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '✓ Mensagem Enviada!';
    submitBtn.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
    
    // Resetar formulário
    contactForm.reset();
    
    // Restaurar botão após 3 segundos
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.background = '';
    }, 3000);
  });
}

// ========== CONTADOR DE SCROLL ==========
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 14, 39, 0.95)';
  } else {
    navbar.style.background = 'rgba(10, 14, 39, 0.8)';
  }
});

// ========== LOADER SIMULADO ==========
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  parallaxElements.forEach(el => {
    const scrollPosition = window.pageYOffset;
    const elementOffset = el.offsetTop;
    const parallaxValue = (scrollPosition - elementOffset) * 0.5;
    el.style.transform = `translateY(${parallaxValue}px)`;
  });
});

// ========== ANIMAÇÕES DE TYPING ==========
function typeWriter(element, text, speed = 50) {
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// ========== TOOLTIP CUSTOMIZADO ==========
document.querySelectorAll('[title]').forEach(el => {
  el.addEventListener('mouseenter', (e) => {
    const tooltip = document.createElement('div');
    tooltip.textContent = e.target.getAttribute('title');
    tooltip.style.cssText = `
      position: fixed;
      padding: 8px 12px;
      background: rgba(0, 212, 255, 0.9);
      color: #0a0e27;
      border-radius: 4px;
      font-size: 12px;
      pointer-events: none;
      z-index: 10000;
      white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + 'px';
    
    el.tooltip = tooltip;
  });
  
  el.addEventListener('mouseleave', (e) => {
    if (e.target.tooltip) {
      e.target.tooltip.remove();
      delete e.target.tooltip;
    }
  });
});

// ========== RIPPLE EFFECT NOS BOTÕES ==========
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      width: 20px;
      height: 20px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      pointer-events: none;
      animation: ripple-animation 0.6s ease-out;
    `;
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Adicionar animação de ripple ao CSS via JavaScript
if (!document.querySelector('style[data-ripple]')) {
  const style = document.createElement('style');
  style.setAttribute('data-ripple', 'true');
  style.textContent = `
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// ========== DETECÇÃO DE REDIMENSIONAMENTO ==========
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    console.log('Janela redimensionada');
  }, 250);
});

// ========== CARREGAR ANIMAÇÃO QUANDO PÁGINA CARREGA ==========
document.addEventListener('DOMContentLoaded', () => {
  // Animação de entrada
  document.body.style.animation = 'fadeIn 0.6s ease-out';
});

// Adicionar animação de fade in
if (!document.querySelector('style[data-fade]')) {
  const style = document.createElement('style');
  style.setAttribute('data-fade', 'true');
  style.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
}

// ========== VALIDAÇÃO DE EMAIL EM TEMPO REAL ==========
const emailInput = document.getElementById('email');
if (emailInput) {
  emailInput.addEventListener('blur', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (this.value && !emailRegex.test(this.value)) {
      this.style.borderColor = '#ff006e';
      this.title = 'Email inválido';
    } else {
      this.style.borderColor = '';
      this.title = '';
    }
  });
}

// ========== LOG DE CARREGAMENTO ==========
console.log('%cBem-vindo ao portfólio de André Nascimento!', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%cTema: Desenvolvedor Web Fullstack & Atleta de MMA', 'color: #ff006e; font-size: 14px;');
