/* =========================================================
   DATOS DEL PORTAFOLIO
   Edita solo este objeto para personalizar todo el sitio.
   ========================================================= */
const portfolio = {
  nombre: 'Wilmer Sarpec',
  iniciales: 'WS',
  roles: ['Desarrollador de Software', 'Desarrollador Full Stack Junior'],
  resumen:
    'Diseño y construyo soluciones de software escalables, seguras y eficientes. Me apasiona convertir problemas complejos en sistemas simples y bien hechos.',
  ubicacion: 'Guatemala',
  correo: 'sarpecwilmer7@gmail.com',
  // WhatsApp: número completo con código de país, solo dígitos (502 = Guatemala)
  whatsapp: '50230037317',
  whatsappMensaje: 'Hola, vi tu portafolio y me gustaría contactarte.',

  sobreMi: [
    'Soy Desarrollador de Software con experiencia en el desarrollo de aplicaciones web, móviles y de escritorio. Me apasiona convertir problemas complejos en sistemas simples y bien hechos.',
    'Me interesa la arquitectura de software, la automatización y las buenas prácticas de seguridad. Siempre busco aprender nuevas tecnologías y aplicarlas para generar valor real en cada proyecto.',
  ],

  estadisticas: [
    { valor: '1+', texto: 'Años de experiencia' },
    { valor: '7+', texto: 'Proyectos completados' },
    { valor: '10+', texto: 'Tecnologías dominadas' },
    { valor: '100%', texto: 'Compromiso' },
  ],

  // Solo nombres de herramientas: sin barras ni porcentajes
  habilidades: [
    {
      categoria: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React-Native', 'Bootstrap', 'Tailwind CSS', 'Angular', 'React'],
    },
    {
      categoria: 'Backend',
      items: ['Node.js', 'Express', 'Python', 'Java', 'PHP', 'APIs REST', 'C#', 'ASP.NET'],
    },
    {
      categoria: 'Bases de datos',
      items: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'],
    },
    {
      categoria: 'Herramientas',
      items: ['Git', 'GitHub', 'VS Code', 'Docker', 'Postman', 'Linux'],
    },
  ],

  // imagen: ruta a la imagen de fondo del proyecto (por ejemplo, una captura).
  // Si la imagen no existe, la tarjeta muestra un degradado de respaldo.
  proyectos: [
    {
      imagen: 'img/ASI.png',
      titulo: ' chatblest – Control de Gastos',
      descripcion:
        'Controla tus gastos y presupuesto desde Android con ayuda de inteligencia artificial. Registra tus gastos, consulta tu presupuesto y guarda tus tickets fácilmente.',
      tags: ['PHP', 'Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
      categoria: 'Web',
      repo: 'https://github.com/123Sarpec/ctrlGastosAI.git',
      demo: 'https://drive.google.com/file/d/1V23-6d3eQoSqY7zV3-691XO_9J7RwpOb/view?usp=sharing',
    },
    {
      imagen: 'img/proyecto1.png',
      titulo: 'AppRestaurant',
      descripcion: 'Sistema web y aplicación Android para restaurantes que optimiza la gestión de pedidos y operaciones. Permite administrar el menú, recibir órdenes en tiempo real, gestionar pedidos desde dispositivos móviles.',
      tags: ['React', 'React-Native', 'Tailwind CSS', 'JavaScript'],
      categoria: 'Web/Android',
      repo: 'https://github.com/123Sarpec/AppRestaurant.git',
      demo: 'https://restaurante-9f5bd.web.app/',
      video: 'https://vimeo.com/1105651488?share=copy#t=0',
    },
    {
      imagen: 'img/dataware.png',
      titulo: 'AdventureWorksDW2022',
      descripcion: 'Desarrollo de un Data Warehouse con modelo estrella, cubo OLAP y visualización de indicadores de ventas en Grafana mediante Docker y SQL Server.',
      tags: ['Docker', 'SQL Server', 'Grafana', 'OLAP', 'Visual Studio', 'Linux'],
      categoria: 'Datos',
      video: 'https://vimeo.com/1105655337',
    },
    {
      imagen: 'img/proyectos/api-auth.jpg',
      titulo: 'API de autenticación',
      descripcion:
        'Servicio REST con autenticación JWT, recuperación de contraseña y control de acceso basado en roles.',
      tags: ['Node.js', 'JWT', 'PostgreSQL'],
      categoria: 'Backend',
      repo: '#',
      demo: '',
    },
    {
      imagen: 'img/proyectos/cicd.jpg',
      titulo: 'Pipeline CI/CD',
      descripcion:
        'Automatización de pruebas y despliegues con contenedores, reduciendo el tiempo de entrega de horas a minutos.',
      tags: ['Docker', 'GitHub Actions', 'Linux'],
      categoria: 'DevOps',
      repo: '#',
      demo: '',
    },
    {
      imagen: 'img/proyectos/tareas.jpg',
      titulo: 'App de tareas',
      descripcion:
        'Aplicación de productividad con almacenamiento local, modo oscuro y sincronización entre dispositivos.',
      tags: ['JavaScript', 'LocalStorage', 'PWA'],
      categoria: 'Web',
      repo: '#',
      demo: '#',
    },
  ],

  // tipo: "trabajo" o "educacion"
  trayectoria: [
    {
      tipo: 'trabajo',
      fecha: '2025 — Actualidad',
      titulo: 'Desarrollador Full Stack',
      lugar: 'Digecam.',
      descripcion:
        'Desarrollo y mantenimiento de aplicaciones web internas, diseño de APIs y optimización de consultas a bases de datos.',
    },
    {
      tipo: 'trabajo',
      fecha: '2021 — 2023',
      titulo: 'Administrador de Sistemas',
      lugar: 'Institución Ejemplo',
      descripcion:
        'Administración de servidores, redes y bases de datos; soporte técnico y automatización de tareas con scripts.',
    },
    {
      tipo: 'educacion',
      fecha: '2016 — 2021',
      titulo: 'Ingeniería en Ciencias y Sistemas',
      lugar: 'Universidad Ejemplo',
      descripcion:
        'Formación en desarrollo de software, estructuras de datos, redes, bases de datos e ingeniería de software.',
    },
  ],

  // Los enlaces de Correo y WhatsApp se generan a partir de "correo" y "whatsapp"
  redes: [
    { nombre: 'GitHub', url: 'https://github.com/', icono: 'github' },
    { nombre: 'LinkedIn', url: 'https://linkedin.com/', icono: 'linkedin' },
    { nombre: 'WhatsApp', url: 'whatsapp', icono: 'whatsapp' },
    { nombre: 'Correo', url: 'correo', icono: 'mail' },
  ],
};

// Enlaces de contacto directo
const enlaceCorreo = () => `mailto:${portfolio.correo}?subject=${encodeURIComponent('Contacto desde tu portafolio')}`;
const enlaceWhatsApp = () =>
  `https://wa.me/${portfolio.whatsapp}?text=${encodeURIComponent(portfolio.whatsappMensaje)}`;
const urlRed = (r) => (r.url === 'correo' ? enlaceCorreo() : r.url === 'whatsapp' ? enlaceWhatsApp() : r.url);

/* =========================================================
   ICONOS SVG
   ========================================================= */
const icons = {
  github:
    '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.21-3.57.94.95-3.48-.22-.36A9.43 9.43 0 0 1 2.6 12.04C2.6 6.84 6.84 2.6 12.05 2.6c2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.45-9.44 9.45Zm8.04-17.49A11.3 11.3 0 0 0 12.04.67C5.77.67.67 5.77.67 12.04c0 2 .52 3.96 1.52 5.68L.57 23.33l5.75-1.51a11.33 11.33 0 0 0 5.72 1.46h.01c6.26 0 11.36-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 5-8-5V6l8 5 8-5v2.24Z"/></svg>',
  external:
    '<svg viewBox="0 0 24 24"><path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7ZM19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7Z"/></svg>',
  play:
    '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7-11-7Z"/></svg>',
  };

/* =========================================================
   RENDERIZADO
   ========================================================= */
const $ = (id) => document.getElementById(id);

function renderSocials(target) {
  $(target).innerHTML = portfolio.redes
    .map((r) => {
      const url = urlRed(r);
      const nuevaPestana = url.startsWith('mailto:') ? '' : ` target="_blank" rel="noopener"`;
      return `<li><a href="${url}"${nuevaPestana} aria-label="${r.nombre}" title="${r.nombre}">${icons[r.icono]}</a></li>`;
    })
    .join('');
}

// Correo y WhatsApp visibles en la sección de contacto
function renderContactDirect() {
  const numero = portfolio.whatsapp.replace(/^502(\d{4})(\d{4})$/, '+502 $1 $2');
  $('contactDirect').innerHTML = `
    <li><a href="${enlaceCorreo()}" title="Redactar un correo">
      ${icons.mail}<span><small>Correo</small>${portfolio.correo}</span></a></li>
    <li><a href="${enlaceWhatsApp()}" target="_blank" rel="noopener" title="Escribir por WhatsApp" class="contact__wa">
      ${icons.whatsapp}<span><small>WhatsApp</small>${numero}</span></a></li>`;
}

function renderHero() {
  document.title = `${portfolio.nombre} | ${portfolio.roles[0]}`;
  $('logo').textContent = `<${portfolio.iniciales} />`;
  $('heroName').textContent = portfolio.nombre;
  $('heroSummary').textContent = portfolio.resumen;
  renderSocials('heroSocials');
}

function renderAbout() {
  $('aboutText').innerHTML = portfolio.sobreMi.map((p) => `<p>${p}</p>`).join('');
  $('stats').innerHTML = portfolio.estadisticas
    .map((s) => `<li class="reveal"><strong>${s.valor}</strong><span>${s.texto}</span></li>`)
    .join('');
}

function renderSkills() {
  $('skills').innerHTML = portfolio.habilidades
    .map(
      (h) => `
    <article class="skill-card reveal">
          <h3>${h.categoria}</h3>
      <ul class="tools">${h.items.map((nombre) => `<li>${nombre}</li>`).join('')}</ul>
    </article>`,
    )
    .join('');
}

function renderProjects(filtro = 'Todos') {
  const lista = filtro === 'Todos' ? portfolio.proyectos : portfolio.proyectos.filter((p) => p.categoria === filtro);

  $('projects').innerHTML = lista
    .map(
      (p) => `
    <article class="project reveal visible" style="--project-img: ${p.imagen ? `url('${p.imagen}')` : 'none'}">
      <div class="project__top">
        <span class="project__category">${p.categoria}</span>
        <div class="project__links">
          ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener" aria-label="Código de ${p.titulo}">${icons.github}</a>` : ''}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" aria-label="Demo de ${p.titulo}">${icons.external}</a>` : ''}
          ${p.video ? `<a href="${p.video}" target="_blank" rel="noopener" aria-label="Video de ${p.titulo}">${icons.play}</a>` : ''}
        </div>
      </div>
      <h3>${p.titulo}</h3>
      <p>${p.descripcion}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
    </article>`,
    )
    .join('');
}

function renderFilters() {
  const categorias = ['Todos', ...new Set(portfolio.proyectos.map((p) => p.categoria))];
  $('filters').innerHTML = categorias
    .map((c, i) => `<button class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${c}">${c}</button>`)
    .join('');

  $('filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
}

function renderTimeline() {
  $('timeline').innerHTML = portfolio.trayectoria
    .map(
      (t) => `
    <li class="timeline__item reveal${t.tipo === 'educacion' ? ' timeline__item--edu' : ''}">
      <span class="timeline__date">${t.tipo === 'educacion' ? ' ' : ' '}${t.fecha}</span>
      <h3>${t.titulo}</h3>
      <p class="timeline__place">${t.lugar}</p>
      <p>${t.descripcion}</p>
    </li>`,
    )
    .join('');
}

function renderFooter() {
  $('footerText').textContent = `© ${new Date().getFullYear()} ${portfolio.nombre} · Hecho con HTML, CSS y JavaScript`;
  renderSocials('contactSocials');
  renderContactDirect();
}

/* =========================================================
   EFECTOS E INTERACCIÓN
   ========================================================= */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Texto que se escribe y borra con los roles
function typeRoles() {
  const el = $('typed');
  if (reduceMotion) {
    el.textContent = portfolio.roles[0];
    return;
  }
  let r = 0,
    c = 0,
    borrando = false;
  (function tick() {
    const palabra = portfolio.roles[r];
    el.textContent = palabra.slice(0, c);
    if (!borrando && c === palabra.length) {
      borrando = true;
      return setTimeout(tick, 1800);
    }
    if (borrando && c === 0) {
      borrando = false;
      r = (r + 1) % portfolio.roles.length;
    }
    c += borrando ? -1 : 1;
    setTimeout(tick, borrando ? 45 : 90);
  })();
}

// Terminal decorativa del hero
function typeTerminal() {
    const lineas = [
        `<span class="t-comment">&lt;?php</span>`,
        ``,
        `<span class="t-key">$nombre</span> = <span class="t-str">"${portfolio.nombre}"</span>;`,
        `<span class="t-key">$rol</span> = <span class="t-str">"${portfolio.roles[0]}"</span>;`,
        `<span class="t-key">$ubicacion</span> = <span class="t-str">"${portfolio.ubicacion}"</span>;`,
        `<span class="t-key">$lenguajes</span> = [`,
        `    <span class="t-str">"PHP"</span>,`,
        `    <span class="t-str">"JavaScript"</span>,`,
        `    <span class="t-str">"SQL"</span>`,
        `];`,
        `<span class="t-key">$disponible</span> = <span class="t-str">true</span>;`,
        `<span class="t-comment">?&gt;</span>`,
        ``,
        `<span class="t-prompt">$</span> <span class="cursor">▋</span>`
    ];

    const term = $('terminal');

    if (reduceMotion) {
        term.innerHTML = lineas.join('\n');
        return;
    }

    let i = 0;

    (function next() {
        if (i >= lineas.length) return;

        term.innerHTML = lineas.slice(0, ++i).join('\n');

        setTimeout(next, 220);
    })();
}

// Aparición al hacer scroll
function setupReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
}

// Navegación: fondo al hacer scroll, enlace activo y menú móvil
function setupNav() {
  const nav = $('nav');
  const links = document.querySelectorAll('.nav__links a');
  const sections = document.querySelectorAll('main section[id]');
  const toggle = $('navToggle');
  const menu = $('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    let actual = '';
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 120) actual = s.id;
    });
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${actual}`));
  });

  toggle.addEventListener('click', () => {
    const abierto = menu.classList.toggle('open');
    toggle.classList.toggle('open', abierto);
    toggle.setAttribute('aria-expanded', abierto);
  });
  links.forEach((a) =>
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
    }),
  );
}

// Modo claro / oscuro (se guarda en localStorage)F2023
function setupTheme() {
  const root = document.documentElement;
  $('themeToggle').addEventListener('click', () => {
    const nuevo = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', nuevo);
    localStorage.setItem('tema', nuevo);
  });
}

// Reglas de validación de cada campo: devuelven el mensaje de error o ""
const reglas = {
  nombre: (v) => (!v ? 'El nombre es obligatorio.' : v.length < 3 ? 'El nombre debe tener al menos 3 caracteres.' : ''),
  correo: (v) =>
    !v
      ? 'El correo es obligatorio.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
        ? 'Escribe un correo válido, por ejemplo nombre@dominio.com.'
        : '',
  mensaje: (v) =>
    !v ? 'El mensaje es obligatorio.' : v.length < 10 ? 'El mensaje debe tener al menos 10 caracteres.' : '',
};

function validarCampo(campo) {
  const error = reglas[campo.name](campo.value.trim());
  $(`error-${campo.name}`).textContent = error;
  campo.classList.toggle('invalid', !!error);
  campo.setAttribute('aria-invalid', !!error);
  return !error;
}

// Formulario: valida los campos y abre el cliente de correo con el mensaje
function setupForm() {
  const form = $('contactForm');
  const estado = $('formStatus');
  const campos = [...form.querySelectorAll('input, textarea')];

  // Valida al salir del campo y vuelve a validar mientras se corrige
  campos.forEach((campo) => {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      if (campo.classList.contains('invalid')) validarCampo(campo);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const validos = campos.map(validarCampo);
    if (validos.includes(false)) {
      estado.className = 'form__status form__status--error';
      estado.textContent = 'Por favor completa correctamente todos los campos obligatorios.';
      campos[validos.indexOf(false)].focus();
      return;
    }
    const datos = new FormData(form);
    const asunto = encodeURIComponent(`Contacto desde portafolio - ${datos.get('nombre').trim()}`);
    const cuerpo = encodeURIComponent(
      `${datos.get('mensaje').trim()}\n\n${datos.get('nombre').trim()} (${datos.get('correo').trim()})`,
    );
    window.location.href = `mailto:${portfolio.correo}?subject=${asunto}&body=${cuerpo}`;
    estado.className = 'form__status form__status--ok';
    estado.textContent = '¡Gracias! Se abrirá tu aplicación de correo para enviar el mensaje.';
    form.reset();
  });
}

/* =========================================================
   INICIO
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderHero();
  renderAbout();
  renderSkills();
  renderFilters();
  renderProjects();
  renderTimeline();
  renderFooter();
  typeRoles();
  typeTerminal();
  setupReveal();
  setupNav();
  setupTheme();
  setupForm();
});
