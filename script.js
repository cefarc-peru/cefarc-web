(() => {
  "use strict";

  const EVENT_OPTIONS = [
    "Foro Nacional sobre Arbitraje en Contrataciones con el Estado y Control Judicial del Laudo (18 MAY)",
    "Conferencia Magistral: Estándares Probatorios y Bifurcación en el Arbitraje Comercial (06 JUN)",
    "Taller Práctico de Redacción de Convenios Arbitrales y Escritos Postulatorios (22 JUL)"
  ];

  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalDialog = document.getElementById("modal-dialog");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  const toastEl = document.getElementById("toast");

  let lastFocusedElement = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 4500);
  };

  /* ------------------------------------------------------------------------
     Menú móvil y scroll suave
     ------------------------------------------------------------------------ */

  const setMobileNavState = (isOpen) => {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    mobileNav.hidden = !isOpen;
    document.body.classList.toggle("is-locked", isOpen && modalBackdrop.hidden);
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMobileNavState(!expanded);
    });

    mobileNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMobileNavState(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1140) {
        setMobileNavState(false);
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const placeholderLabel = anchor.getAttribute("data-placeholder-link");
      if (placeholderLabel) {
        event.preventDefault();
        showToast(
          `Enlace pendiente de configuración: reemplace ${placeholderLabel} en index.html con su URL institucional.`
        );
        return;
      }

      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      setMobileNavState(false);
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", targetId);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Contenido de modales (formularios e información editorial)
     ------------------------------------------------------------------------ */

  const buildEventOptionsMarkup = (selectedEvent) =>
    EVENT_OPTIONS.map((item) => {
      const selected = item === selectedEvent ? " selected" : "";
      return `<option value="${escapeHtml(item)}"${selected}>${escapeHtml(item)}</option>`;
    }).join("");

  const getModalConfig = (type, triggerEl) => {
    switch (type) {
      case "inscripcion": {
        const selectedEvent = triggerEl?.getAttribute("data-event") || EVENT_OPTIONS[0];
        return {
          eyebrow: "Agenda académica",
          title: "Inscripción a actividad",
          html: `
            <form class="form" id="modal-form" data-form-type="inscripcion" novalidate>
              <p class="form__intro">
                Complete sus datos para registrar su solicitud de inscripción. Recibirá los accesos y constancia de confirmación en el correo indicado.
              </p>
              <div class="field">
                <label class="field__label" for="ins-evento">Actividad académica</label>
                <select class="field__select" id="ins-evento" name="evento" required>
                  ${buildEventOptionsMarkup(selectedEvent)}
                </select>
                <span class="field__error" id="err-ins-evento" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="ins-nombre">Nombre y apellidos</label>
                <input class="field__input" id="ins-nombre" name="nombre" type="text" placeholder="Ej. [Nombre completo]" autocomplete="name" required>
                <span class="field__error" id="err-ins-nombre" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="ins-correo">Correo electrónico</label>
                <input class="field__input" id="ins-correo" name="correo" type="email" placeholder="[correo@ejemplo.edu.pe]" autocomplete="email" required>
                <span class="field__error" id="err-ins-correo" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="ins-institucion">Universidad o institución</label>
                <input class="field__input" id="ins-institucion" name="institucion" type="text" placeholder="[Facultad, estudio o institución]" required>
                <span class="field__error" id="err-ins-institucion" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__checkbox-row" for="ins-acepto">
                  <input class="field__checkbox" id="ins-acepto" name="acepto" type="checkbox" required>
                  <span>Autorizo el uso de mis datos exclusivamente para gestionar mi inscripción y remitir comunicaciones académicas vinculadas a esta actividad.</span>
                </label>
                <span class="field__error" id="err-ins-acepto" aria-live="polite"></span>
              </div>
              <div class="form__footer">
                <button type="button" class="btn btn--outline-dark btn--sm" data-close-modal>Cancelar</button>
                <button type="submit" class="btn btn--primary btn--sm">Confirmar registro</button>
              </div>
            </form>
          `
        };
      }

      case "consultas":
        return {
          eyebrow: "Contacto institucional",
          title: "Enviar una consulta",
          html: `
            <form class="form" id="modal-form" data-form-type="consultas" novalidate>
              <p class="form__intro">
                ¿Desea información sobre convenios académicos, publicaciones o participación en eventos? Escríbanos mediante este formulario o a cefarccirculodeestudios@gmail.com.
              </p>
              <div class="field">
                <label class="field__label" for="con-nombre">Nombre y apellidos</label>
                <input class="field__input" id="con-nombre" name="nombre" type="text" placeholder="[Nombre completo]" autocomplete="name" required>
                <span class="field__error" id="err-con-nombre" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="con-correo">Correo electrónico</label>
                <input class="field__input" id="con-correo" name="correo" type="email" placeholder="[correo@ejemplo.com]" autocomplete="email" required>
                <span class="field__error" id="err-con-correo" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="con-asunto">Asunto</label>
                <select class="field__select" id="con-asunto" name="asunto" required>
                  <option value="">Seleccione una opción</option>
                  <option value="Membresía y convocatoria">Membresía y convocatoria</option>
                  <option value="Publicaciones y editorial">Publicaciones y editorial</option>
                  <option value="Eventos y alianzas">Eventos y alianzas académicas</option>
                  <option value="Otros">Otra consulta institucional</option>
                </select>
                <span class="field__error" id="err-con-asunto" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="con-mensaje">Mensaje</label>
                <textarea class="field__textarea" id="con-mensaje" name="mensaje" placeholder="Describa brevemente su consulta..." required></textarea>
                <span class="field__error" id="err-con-mensaje" aria-live="polite"></span>
              </div>
              <div class="form__footer">
                <button type="button" class="btn btn--outline-dark btn--sm" data-close-modal>Cancelar</button>
                <button type="submit" class="btn btn--primary btn--sm">Enviar consulta</button>
              </div>
            </form>
          `
        };

      case "boletin":
        return {
          eyebrow: "Boletín CEFARC",
          title: "Suscribirse al boletín",
          html: `
            <form class="form" id="modal-form" data-form-type="boletin" novalidate>
              <p class="form__intro">
                Reciba periódicamente nuestras convocatorias de investigación, novedades editoriales y agenda de seminarios en arbitraje y solución de controversias.
              </p>
              <div class="field">
                <label class="field__label" for="bol-correo">Correo electrónico</label>
                <input class="field__input" id="bol-correo" name="correo" type="email" placeholder="[correo@ejemplo.com]" autocomplete="email" required>
                <span class="field__error" id="err-bol-correo" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="bol-area">Área de interés principal</label>
                <select class="field__select" id="bol-area" name="area">
                  <option value="Arbitraje comercial y civil">Arbitraje comercial y civil</option>
                  <option value="Contrataciones con el Estado">Arbitraje en contrataciones con el Estado</option>
                  <option value="Arbitraje internacional de inversiones">Arbitraje internacional de inversiones</option>
                  <option value="Negociación, mediación y JRD">Negociación, mediación y JRD</option>
                </select>
                <span class="field__error" id="err-bol-area" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__checkbox-row" for="bol-acepto">
                  <input class="field__checkbox" id="bol-acepto" name="acepto" type="checkbox" required>
                  <span>Acepto recibir el boletín institucional de CEFARC y comprendo que podré cancelar mi suscripción en cualquier momento.</span>
                </label>
                <span class="field__error" id="err-bol-acepto" aria-live="polite"></span>
              </div>
              <div class="form__footer">
                <button type="button" class="btn btn--outline-dark btn--sm" data-close-modal>Cancelar</button>
                <button type="submit" class="btn btn--primary btn--sm">Suscribirse</button>
              </div>
            </form>
          `
        };

      case "membresia":
        return {
          eyebrow: "Convocatoria semestral",
          title: "Postulación a la membresía",
          html: `
            <form class="form" id="modal-form" data-form-type="membresia" novalidate>
              <p class="form__intro">
                Registre su interés en la próxima convocatoria de miembros. La Secretaría Académica remitirá las bases completas y el cronograma de evaluación.
              </p>
              <div class="field">
                <label class="field__label" for="mem-nombre">Nombre y apellidos</label>
                <input class="field__input" id="mem-nombre" name="nombre" type="text" placeholder="[Nombre completo]" autocomplete="name" required>
                <span class="field__error" id="err-mem-nombre" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="mem-correo">Correo electrónico</label>
                <input class="field__input" id="mem-correo" name="correo" type="email" placeholder="[correo@universidad.edu.pe]" autocomplete="email" required>
                <span class="field__error" id="err-mem-correo" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="mem-perfil">Modalidad de interés</label>
                <select class="field__select" id="mem-perfil" name="perfil" required>
                  <option value="">Seleccione una modalidad</option>
                  <option value="Miembro aspirante (Estudiante)">Miembro aspirante (Estudiante de Derecho)</option>
                  <option value="Miembro ordinario (Egresado)">Miembro ordinario (Egresado o bachiller)</option>
                  <option value="Investigador asociado">Investigador asociado</option>
                </select>
                <span class="field__error" id="err-mem-perfil" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__label" for="mem-comision">Grupo de investigación preferente</label>
                <select class="field__select" id="mem-comision" name="comision">
                  <option value="Arbitraje comercial y societario">Arbitraje comercial y societario</option>
                  <option value="Arbitraje en contratación pública">Arbitraje en contratación pública</option>
                  <option value="Mecanismos colaborativos y mediación">Mecanismos colaborativos y mediación</option>
                  <option value="Equipo editorial y publicaciones">Equipo editorial y publicaciones</option>
                </select>
                <span class="field__error" id="err-mem-comision" aria-live="polite"></span>
              </div>
              <div class="field">
                <label class="field__checkbox-row" for="mem-acepto">
                  <input class="field__checkbox" id="mem-acepto" name="acepto" type="checkbox" required>
                  <span>Declaro conocer el carácter académico de la convocatoria y autorizo el tratamiento de estos datos para recibir información del proceso.</span>
                </label>
                <span class="field__error" id="err-mem-acepto" aria-live="polite"></span>
              </div>
              <div class="form__footer">
                <button type="button" class="btn btn--outline-dark btn--sm" data-close-modal>Cancelar</button>
                <button type="submit" class="btn btn--primary btn--sm">Enviar postulación</button>
              </div>
            </form>
          `
        };

      case "representantes":
        return {
          eyebrow: "Organización interna",
          title: "Representantes del círculo",
          html: `
            <p class="modal-text">
              CEFARC se gobierna bajo principios de colegialidad, alternancia directiva y mérito académico. Reemplace los espacios en corchetes con los nombres vigentes de su junta directiva.
            </p>
            <ul class="modal-list">
              <li><strong>Dirección General:</strong> [Nombre y apellidos del representante] · cefarccirculodeestudios@gmail.com</li>
              <li><strong>Subdirección Académica y de Investigación:</strong> [Nombre y apellidos del representante]</li>
              <li><strong>Comisión de Publicaciones y Editorial:</strong> [Nombre y apellidos del representante]</li>
              <li><strong>Comisión de Formación y Eventos:</strong> [Nombre y apellidos del representante]</li>
              <li><strong>Secretaría de Membresía y Relaciones Institucionales:</strong> [Nombre y apellidos del representante]</li>
            </ul>
            <div class="modal-actions">
              <button type="button" class="btn btn--primary btn--sm" data-close-modal>Cerrar</button>
            </div>
          `
        };

      case "publicacion":
        return {
          eyebrow: "Publicación institucional",
          title: "Anuario CEFARC · Edición 2027",
          html: `
            <p class="modal-text">
              El <em>Anuario de Arbitraje y Resolución de Conflictos</em> constituye el órgano de difusión científica de CEFARC. Reúne estudios doctrinales, análisis de laudos relevantes y ensayos sobre mecanismos alternativos de solución de controversias.
            </p>
            <ul class="modal-list">
              <li><strong>Periodicidad:</strong> Anual (edición digital de acceso abierto).</li>
              <li><strong>Líneas temáticas:</strong> Arbitraje comercial, contratación pública, arbitraje de inversiones, mediación, negociación y JRD.</li>
              <li><strong>Cierre de recepción:</strong> [Fecha de cierre de convocatoria].</li>
              <li><strong>Envío de manuscritos:</strong> cefarccirculodeestudios@gmail.com</li>
            </ul>
            <div class="modal-actions">
              <button type="button" class="btn btn--outline-dark btn--sm" data-open-modal="lineamientos">Ver lineamientos</button>
              <button type="button" class="btn btn--primary btn--sm" data-close-modal>Cerrar</button>
            </div>
          `
        };

      case "lineamientos":
        return {
          eyebrow: "Normativa editorial",
          title: "Lineamientos para autores",
          html: `
            <p class="modal-text">
              Los textos remitidos al equipo editorial de CEFARC deberán ser originales e inéditos, con riguroso aparato crítico y adecuada sistematización normativa y jurisprudencial.
            </p>
            <ul class="modal-list">
              <li><strong>Extensión sugerida:</strong> Entre 3 500 y 7 000 palabras para artículos de investigación; hasta 2 500 palabras para comentarios de laudo.</li>
              <li><strong>Formato de archivo:</strong> Documento editable (.docx) en tamaño A4, interlineado 1.5, fuente serif estándar de 12 puntos.</li>
              <li><strong>Sistema de citación:</strong> Notas al pie conforme a [Guía de estilo / Norma de citación institucional].</li>
              <li><strong>Resumen y palabras clave:</strong> Sumario ejecutivo en español (máx. 180 palabras) y cinco descriptores jurídicos.</li>
              <li><strong>Evaluación:</strong> Revisión editorial preliminar y arbitraje por pares bajo modalidad doble ciego.</li>
            </ul>
            <div class="modal-actions">
              <button type="button" class="btn btn--primary btn--sm" data-close-modal>Entendido</button>
            </div>
          `
        };

      case "privacidad":
        return {
          eyebrow: "Aviso legal",
          title: "Políticas de privacidad",
          html: `
            <p class="modal-text">
              La presente landing page estática de CEFARC no utiliza rastreadores publicitarios ni cookies de terceros. Los datos ingresados en los formularios se validan únicamente de forma local en su navegador hasta que la institución conecte un servicio receptor oficial.
            </p>
            <p class="modal-text">
              Para ejercer derechos de acceso, rectificación o eliminación de datos personales vinculados a actividades académicas o convocatorias, escriba a <strong>cefarccirculodeestudios@gmail.com</strong>.
            </p>
            <p class="modal-text">
              <em>Última actualización: [Mes y año de publicación].</em>
            </p>
            <div class="modal-actions">
              <button type="button" class="btn btn--primary btn--sm" data-close-modal>Cerrar</button>
            </div>
          `
        };

      default:
        return null;
    }
  };

  /* ------------------------------------------------------------------------
     Validación y confirmación de formularios
     ------------------------------------------------------------------------ */

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  };

  const attachFormHandler = (form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formType = form.getAttribute("data-form-type");
      let firstInvalid = null;
      let isValid = true;

      const checkRequiredText = (id, label, minLen = 2) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        const val = el.value.trim();
        if (val.length < minLen) {
          setFieldError(el, `err-${id}`, `Ingrese ${label}.`);
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(el, `err-${id}`, "");
        }
      };

      const checkEmail = (id) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        const val = el.value.trim();
        if (!val) {
          setFieldError(el, `err-${id}`, "Ingrese su correo electrónico.");
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else if (!isValidEmail(val)) {
          setFieldError(el, `err-${id}`, "Ingrese un correo electrónico válido.");
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(el, `err-${id}`, "");
        }
      };

      const checkCheckbox = (id, msg) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        if (!el.checked) {
          setFieldError(el, `err-${id}`, msg);
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(el, `err-${id}`, "");
        }
      };

      if (formType === "inscripcion") {
        checkRequiredText("ins-evento", "una actividad académica");
        checkRequiredText("ins-nombre", "su nombre y apellidos", 3);
        checkEmail("ins-correo");
        checkRequiredText("ins-institucion", "su universidad o institución", 2);
        checkCheckbox("ins-acepto", "Debe autorizar el uso de sus datos para continuar.");
      } else if (formType === "consultas") {
        checkRequiredText("con-nombre", "su nombre y apellidos", 3);
        checkEmail("con-correo");
        checkRequiredText("con-asunto", "un asunto de consulta", 1);
        checkRequiredText("con-mensaje", "un mensaje de al menos 10 caracteres", 10);
      } else if (formType === "boletin") {
        checkEmail("bol-correo");
        checkCheckbox("bol-acepto", "Debe aceptar la suscripción al boletín.");
      } else if (formType === "membresia") {
        checkRequiredText("mem-nombre", "su nombre y apellidos", 3);
        checkEmail("mem-correo");
        checkRequiredText("mem-perfil", "una modalidad de interés", 1);
        checkCheckbox("mem-acepto", "Debe confirmar su conformidad para continuar.");
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const successMessages = {
        inscripcion: {
          title: "Solicitud de inscripción registrada",
          text: "Sus datos fueron validados correctamente para la actividad seleccionada."
        },
        consultas: {
          title: "Consulta validada con éxito",
          text: "Su mensaje está listo para ser atendido por el equipo institucional de CEFARC."
        },
        boletin: {
          title: "Suscripción al boletín confirmada",
          text: "Su correo electrónico quedó validado para recibir las novedades académicas de CEFARC."
        },
        membresia: {
          title: "Preinscripción de membresía registrada",
          text: "Agradecemos su interés en integrar los grupos permanentes de investigación y formación de CEFARC."
        }
      };

      const msg = successMessages[formType] || {
        title: "Formulario validado",
        text: "La información se procesó correctamente."
      };

      modalBody.innerHTML = `
        <div class="form-success" role="status" aria-live="polite">
          <h3 class="form-success__title">${escapeHtml(msg.title)}</h3>
          <p class="form-success__text">${escapeHtml(msg.text)}</p>
          <p class="form-success__note">
            Nota técnica (GitHub Pages): este sitio funciona de forma estática en el navegador. Para recibir envíos en tiempo real, conecte este formulario a Formspree, Google Forms o su correo institucional cefarccirculodeestudios@gmail.com.
          </p>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn--primary btn--sm" data-close-modal>Cerrar</button>
        </div>
      `;

      const closeBtn = modalBody.querySelector("[data-close-modal]");
      if (closeBtn) closeBtn.focus();
    });
  };

  /* ------------------------------------------------------------------------
     Controlador accesible de modales
     ------------------------------------------------------------------------ */

  const getFocusableElements = (container) =>
    Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);

  const openModal = (type, triggerEl = null) => {
    const config = getModalConfig(type, triggerEl);
    if (!config || !modalBackdrop || !modalDialog) return;

    if (modalBackdrop.hidden) {
      lastFocusedElement = triggerEl || document.activeElement;
    }

    setMobileNavState(false);

    modalEyebrow.textContent = config.eyebrow;
    modalTitle.textContent = config.title;
    modalBody.innerHTML = config.html;

    const form = modalBody.querySelector("#modal-form");
    if (form) {
      attachFormHandler(form);
    }

    modalBackdrop.hidden = false;
    document.body.classList.add("is-locked");

    const focusables = getFocusableElements(modalDialog);
    if (focusables.length > 0) {
      focusables[0].focus();
    } else {
      modalDialog.focus();
    }
  };

  const closeModal = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove("is-locked");
    modalBody.innerHTML = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  };

  document.addEventListener("click", (event) => {
    const openTrigger = event.target.closest("[data-open-modal]");
    if (openTrigger) {
      event.preventDefault();
      openModal(openTrigger.getAttribute("data-open-modal"), openTrigger);
      return;
    }

    if (event.target.closest("[data-close-modal]")) {
      event.preventDefault();
      closeModal();
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeModal();
      } else if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
        setMobileNavState(false);
        navToggle.focus();
      }
      return;
    }

    if (event.key === "Tab" && modalBackdrop && !modalBackdrop.hidden) {
      const focusables = getFocusableElements(modalDialog);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
