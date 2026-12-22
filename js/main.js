const translations = {
  es: {
    title: 'Lucas Ponce - Dev Backend',
    description: 'Estudiante de Ingeniería en Sistemas. Desarrollo backend.',
    'nav.projects': 'Proyectos',
    'nav.about': 'Sobre Mí',
    'nav.skills': 'Habilidades',
    'nav.contact': 'Contacto',
    'hero.role': 'Desarrollador Backend',
    'hero.sub': 'Estudiante avanzado de Ingeniería en Sistemas. Construyo APIs y sistemas con Python, FastAPI, NestJS y PostgreSQL.',
    'hero.cv': 'Descargar CV',
    'projects.title': 'Mis Proyectos',
    'project1.title': 'Sistema de gestión para distribuidora de bebidas',
    'project1.desc': 'Backend y panel de control para la gestión integral de una distribuidora mayorista de bebidas. Implementa circuitos de compras, ventas, devoluciones y ajustes de stock con trazabilidad por lotes y lógica FEFO, priorizando la integridad de datos mediante bajas lógicas y validaciones de negocio. Cuenta con autenticación JWT por roles, rate limiting, entorno contenerizado con Docker y alertas automáticas por WhatsApp para reposición y vencimientos.',
    'project2.title': 'Bot de Turnos - LP Peluquería',
    'project2.desc': 'Bot de WhatsApp conectado a Gemini y Supabase para agendar turnos y gestionar la agenda por chat, sin la necesidad de comandos. Revisa la disponibilidad real del día (días cerrados, bloqueos y turnos ocupados para evitar solapamientos), recuerda el contexto de la charla por 24 horas y exige confirmación explícita antes de guardar turnos o aplicar cambios del dueño, como ver turnos, bloquear días o actualizar precios.',
    'project3.title': 'API Guardian',
    'project3.desc': 'Sistema de monitoreo y seguridad para APIs REST desarrollado con FastAPI y PostgreSQL. Separa la API objetivo (con JWT y middleware de logging que redacta datos sensibles), un simulador de tráfico y un motor de análisis que combina Isolation Forest con reglas para detectar fuerza bruta, scraping, fuzzing y SQL injection, generando alertas trazables vinculadas a los requests que las originaron.',
    'project.link': 'Ver repositorio',
    'about.title': 'Sobre mí',
    'about.p1': 'Me especializo en backend: construyo APIs y diseño bases de datos. Priorizo entender a fondo la lógica de negocio antes de escribir código y modelar los datos con precisión, porque ahí se define la estabilidad de un sistema.',
    'about.p2': 'Estuve a cargo del backend de un sistema de gestión de compras, ventas y stock (NestJS, PostgreSQL, JWT, Docker) y desarrollé un bot que agenda turnos por WhatsApp con IA, conectado a la disponibilidad real de un negocio.',
    'about.p3': 'Curso el tramo final de Ingeniería en Sistemas en la UTN FRVM y busco una pasantía o un puesto junior como desarrollador backend.',
    'skills.title': 'Mis Habilidades',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.tools': 'Herramientas',
    'skills.learning': 'Aprendiendo',
    'soft.1': 'Resolución de problemas',
    'soft.2': 'Trabajo en equipo',
    'soft.3': 'Aprendizaje continuo',
    'soft.4': 'Comunicación efectiva',
    'soft.5': 'Pensamiento crítico',
    'contact.title': 'Hablemos',
    'contact.p1': 'Estoy buscando sumarme a un equipo de desarrollo backend donde pueda aportar y seguir creciendo.',
    'contact.p2': 'Escribime a <a href="mailto:luucasponnce75@gmail.com" class="contact__mail">luucasponnce75@gmail.com</a> o dejame un mensaje para ponernos en contacto.',
    'form.name': 'Nombre',
    'form.email': 'Email',
    'form.message': 'Mensaje',
    'form.submit': 'Enviar mensaje',
    'form.success': '¡Gracias por escribirme! Recibí tu mensaje y te respondo a la brevedad.',
    'form.error': 'No se pudo enviar el mensaje. Probá de nuevo o escribime por mail.',
    'form.networkError': 'Error de conexión. Probá de nuevo o escribime por mail.',
    'footer.note': 'Hecho con HTML, CSS y JS',
    'footer.code': 'Ver código',
  },
  en: {
    title: 'Lucas Ponce - Backend Dev',
    description: 'Systems Engineering student. Backend development.',
    'nav.projects': 'Projects',
    'nav.about': 'About Me',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'hero.role': 'Backend Developer',
    'hero.sub': 'Advanced Systems Engineering student. I build APIs and systems using Python, FastAPI, NestJS, and PostgreSQL.',
    'hero.cv': 'Download CV',
    'projects.title': 'My Projects',
    'project1.title': 'Management System for a Beverage Distributor',
    'project1.desc': 'Backend and control panel for the comprehensive management of a wholesale beverage distributor. It implements processes for purchasing, sales, returns, and inventory adjustments with batch traceability and FEFO logic, prioritizing data integrity through logical write-offs and business validations. It features role-based JWT authentication, rate limiting, a containerized environment using Docker, and automatic WhatsApp alerts for restocking and expiration dates.',
    'project2.title': 'Appointment Scheduling Bot - LP Peluquería',
    'project2.desc': 'A WhatsApp bot connected to Gemini and Supabase for scheduling appointments and managing the calendar via chat, without the need for commands. It checks real-time availability (closed days, blocked times, and booked appointments to avoid overlaps), retains the chat context for 24 hours, and requires explicit confirmation before saving appointments or applying changes made by the owner, such as viewing appointments, blocking days, or updating prices.',
    'project3.title': 'API Guardian',
    'project3.desc': 'A monitoring and security system for REST APIs developed using FastAPI and PostgreSQL. It separates the target API (with JWT and logging middleware that redacts sensitive data), a traffic simulator, and an analytics engine that combines Isolation Forest with rules to detect brute-force attacks, scraping, fuzzing, and SQL injection, generating traceable alerts linked to the requests that triggered them.',
    'project.link': 'View repository',
    'about.title': 'About Me',
    'about.p1': 'I specialize in backend development: I build APIs and design databases. I make it a priority to thoroughly understand the business logic before writing code and to model the data accurately, because that’s what determines a system’s stability.',
    'about.p2': 'I was in charge of the backend for a purchasing, sales, and inventory management system (NestJS, PostgreSQL, JWT, Docker) and developed an AI-powered bot that schedules appointments via WhatsApp, linked to a business’s real-time availability.',
    'about.p3': 'I am in the final semester of the Systems Engineering program at UTN FRVM and am looking for an internship or an entry-level position as a backend developer.',
    'skills.title': 'My Skills',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.tools': 'Tools',
    'skills.learning': 'Learning',
    'soft.1': 'Troubleshooting',
    'soft.2': 'Teamwork',
    'soft.3': 'Continuous Learning',
    'soft.4': 'Effective Communication',
    'soft.5': 'Critical Thinking',
    'contact.title': "Let's talk",
    'contact.p1': "I'm looking to join a backend development team where I can contribute and continue to grow.",
    'contact.p2': 'Email me at <a href="mailto:luucasponnce75@gmail.com" class="contact__mail">luucasponnce75@gmail.com</a> or leave me a message so we can get in touch.',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.message': 'Message',
    'form.submit': 'Send message',
    'form.success': 'Thanks for writing to me! I received your message and will get back to you as soon as possible.',
    'form.error': 'The message could not be sent. Please try again or email me.',
    'form.networkError': 'Connection error. Please try again or email me.',
    'footer.note': 'Built with HTML, CSS, and JavaScript',
    'footer.code': 'View code',
  },
};

const langSwitch = document.querySelector('.lang-switch');
const langOpts = document.querySelectorAll('.lang-switch__opt');
let currentLang = 'es';

function getLangMsg(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.es[key] || '';
}

function syncLangSwitch(lang) {
  const isEn = lang === 'en';
  if (langSwitch) {
    langSwitch.setAttribute('aria-pressed', String(isEn));
    langSwitch.dataset.currentLang = lang;
  }
  langOpts.forEach((opt) => {
    opt.classList.toggle('is-active', opt.dataset.lang === lang);
  });
}

function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : 'es';
  const dict = translations[currentLang];
  document.documentElement.lang = currentLang;
  if (dict.title) document.title = dict.title;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && dict.description) metaDescription.setAttribute('content', dict.description);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) el.innerHTML = dict[key];
  });

  syncLangSwitch(currentLang);
  localStorage.setItem('portfolio_lang', currentLang);
}

langSwitch?.addEventListener('click', () => {
  const nextLang = currentLang === 'es' ? 'en' : 'es';
  applyLanguage(nextLang);
});

const form = document.querySelector('.form');
const status = document.querySelector('.form__status');
const button = form?.querySelector('button[type="submit"]');

function showStatus(message, isError = false) {
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('is-error', isError);
  status.classList.add('is-visible');
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (button) button.disabled = true;
  status?.classList.remove('is-visible');

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const data = await res.json();

    if (data.success) {
      form.reset();
      form.hidden = true;
      showStatus(getLangMsg('form.success'));
    } else {
      showStatus(getLangMsg('form.error'), true);
    }
  } catch {
    showStatus(getLangMsg('form.networkError'), true);
  } finally {
    if (button) button.disabled = false;
  }
});

const savedLang = localStorage.getItem('portfolio_lang') || 'es';
applyLanguage(savedLang);

const nameEl = document.querySelector('.hero__name');

if (nameEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fullText = nameEl.textContent.trim();
  const typeDelay = 75;
  const eraseDelay = 45;
  const holdAfterType = 3200;
  const holdAfterErase = 600;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const runLoop = async () => {
    nameEl.classList.add('is-typing');

    while (true) {
      nameEl.textContent = '';
      for (let i = 1; i <= fullText.length; i += 1) {
        nameEl.textContent = fullText.slice(0, i);
        await sleep(typeDelay);
      }

      await sleep(holdAfterType);

      for (let i = fullText.length - 1; i >= 0; i -= 1) {
        nameEl.textContent = fullText.slice(0, i);
        await sleep(eraseDelay);
      }

      await sleep(holdAfterErase);
    }
  };

  runLoop();
}

// ---------- SCROLL REVEAL ----------
const revealTargets = document.querySelectorAll(
  '.projects h2, .project, .about h2, .about__inner, .skills h2, .skills__card, .tags--soft, .contact h2, .contact__intro, .form'
);

if (revealTargets.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');

    if (el.classList.contains('skills__card')) {
      const delayIndex = (index % 4);
      if (delayIndex > 0) el.classList.add(`reveal--delay-${delayIndex}`);
    }
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealTargets.forEach((el) => observer.observe(el));
}