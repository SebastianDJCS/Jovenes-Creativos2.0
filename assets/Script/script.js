// Scroll suave para navegación
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      // Cierra menú móvil si está abierto
      document.querySelector('nav ul').classList.remove('show-menu');
    }
  });
});

// Mostrar/ocultar menú en móviles
const navUl = document.querySelector('nav ul');
const menuBtn = document.querySelector('.menu-btn');
if (menuBtn) {
  menuBtn.textContent = '☰';
  menuBtn.addEventListener('click', () => {
    navUl.classList.toggle('show-menu');
  });
}

// Animar barras de skills al hacer scroll
function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      bar.style.width = bar.getAttribute('data-percent') + '%';
    }
  });
}
window.addEventListener('scroll', animateSkillBars);
window.addEventListener('DOMContentLoaded', animateSkillBars);

// Modo oscuro/claro
const themeBtn = document.querySelector('.theme-btn');
if (themeBtn) {
  themeBtn.textContent = '🌙';
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  });
}

// Validación de formulario
document.querySelectorAll('.contacto form').forEach(form => {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = form.querySelector('input[name="nombre"]');
    const correo = form.querySelector('input[name="correo"]');
    let valid = true;
    if (!nombre.value.trim()) {
      nombre.style.borderColor = 'red';
      valid = false;
    } else {
      nombre.style.borderColor = '';
    }
    if (!correo.value.match(/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/)) {
      correo.style.borderColor = 'red';
      valid = false;
    } else {
      correo.style.borderColor = '';
    }
    if (!valid) {
      alert('Por favor, completa correctamente los campos.');
      return;
    }
    alert('¡Mensaje enviado con éxito!');
    form.reset();
  });
});

// Botón para volver arriba
const upBtn = document.querySelector('.up-btn');
if (upBtn) {
  upBtn.textContent = '↑';
  window.addEventListener('scroll', () => {
    upBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
  });
  upBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}