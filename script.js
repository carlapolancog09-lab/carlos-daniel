// === VARIABLES ===
let contador = 0;
const contadorElemento = document.getElementById('contador');
const carritoBtn = document.getElementById('carrito-btn');

// === ANIMACIÓN DEL CONTADOR ===
function animarContador() {
  contadorElemento.style.transform = 'scale(1.4)';
  contadorElemento.style.transition = 'transform 0.3s ease';
  setTimeout(() => {
    contadorElemento.style.transform = 'scale(1)';
  }, 300);
}

// === SONIDO DE CLICK ===
const sonidoAgregar = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_4f7adf87d7.mp3?filename=click-124467.mp3');

// === MENSAJE FLOTANTE ===
function mostrarMensaje(texto, tipo = 'exito') {
  const mensaje = document.createElement('div');
  mensaje.textContent = texto;
  mensaje.className = `mensaje-flotante ${tipo}`;
  document.body.appendChild(mensaje);
  setTimeout(() => mensaje.classList.add('mostrar'), 10);
  setTimeout(() => {
    mensaje.classList.remove('mostrar');
    setTimeout(() => mensaje.remove(), 300);
  }, 2000);
}

// === BOTONES AGREGAR ===
document.querySelectorAll('.agregar').forEach(boton => {
  boton.addEventListener('click', () => {
    contador++;
    contadorElemento.textContent = contador;
    animarContador();
    sonidoAgregar.play();
    mostrarMensaje('✅ Producto agregado al carrito');
  });
});

// === BOTÓN DEL CARRITO ===
carritoBtn.addEventListener('click', () => {
  if (contador === 0) {
    mostrarMensaje('🛒 Tu carrito está vacío', 'error');
  } else {
    mostrarMensaje(`🛍️ Tienes ${contador} producto(s) en tu carrito`, 'info');
  }
});

// === ANIMACIÓN DE ENTRADA SUAVE ===
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.producto, .categoria, .oferta, .reseña').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'all 0.8s ease';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });

  document.querySelectorAll('.producto, .categoria, .oferta, .reseña').forEach(el => {
    observer.observe(el);
  });
});

// === BOTÓN VOLVER ARRIBA ===
const volverArriba = document.createElement('button');
volverArriba.innerHTML = '⬆️';
volverArriba.id = 'volver-arriba';
document.body.appendChild(volverArriba);

volverArriba.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    volverArriba.classList.add('visible');
  } else {
    volverArriba.classList.remove('visible');
  }
});
