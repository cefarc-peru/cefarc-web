(() => {
  "use strict";

  const DATA = window.CEFARC_DATA || {
    site: { email: "cefarccirculodeestudios@gmail.com" },
    members: [],
    articles: [],
    news: [],
    events: [],
    sessions: [],
    researchGroups: [],
    institutionalPapers: [],
    regulations: []
  };

  const EVENT_OPTIONS = DATA.events.length
    ? DATA.events.map((ev) => ev.modalValue)
    : [
        "Foro Nacional sobre Arbitraje en Contrataciones con el Estado y Control Judicial del Laudo (18 MAY)",
        "Conferencia Magistral: Estándares Probatorios y Bifurcación en el Arbitraje Comercial (06 JUN)"
      ];

  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const dropdownToggle = document.getElementById("cefarc-dropdown-toggle");
  const dropdownMenu = document.getElementById("cefarc-dropdown-menu");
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
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const normalizeText = (value) =>
    String(value ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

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
     Menú desplegable institucional (CEFARC ▾)
     ------------------------------------------------------------------------ */

  const setDropdownState = (isOpen) => {
    if (!dropdownToggle || !dropdownMenu) return;
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
    dropdownMenu.hidden = !isOpen;
  };

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const expanded = dropdownToggle.getAttribute("aria-expanded") === "true";
      setDropdownState(!expanded);
    });

    document.addEventListener("click", (event) => {
      if (
        !dropdownMenu.hidden &&
        !dropdownMenu.contains(event.target) &&
        !dropdownToggle.contains(event.target)
      ) {
        setDropdownState(false);
      }
    });
  }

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
    document.body.classList.toggle("is-locked", isOpen && (!modalBackdrop || modalBackdrop.hidden));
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
      if (window.innerWidth >= 1200) {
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
          `Enlace pendiente de configuración: reemplace ${placeholderLabel} con su URL oficial.`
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
     Validación compartida de formularios (modales y formularios embebidos)
     ------------------------------------------------------------------------ */

  const setFieldError = (form, inputEl, errorId, message) => {
    const errorEl = form.querySelector(`#${errorId}`) || document.getElementById(errorId);
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  };

  const attachFormHandler = (form, onSuccess) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formType = form.getAttribute("data-form-type");
      let firstInvalid = null;
      let isValid = true;

      const checkRequiredText = (id, label, minLen = 2) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        if (el.value.trim().length < minLen) {
          setFieldError(form, el, `err-${id}`, `Ingrese ${label}.`);
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(form, el, `err-${id}`, "");
        }
      };

      const checkEmail = (id) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        const val = el.value.trim();
        if (!val) {
          setFieldError(form, el, `err-${id}`, "Ingrese su correo electrónico.");
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else if (!isValidEmail(val)) {
          setFieldError(form, el, `err-${id}`, "Ingrese un correo electrónico válido.");
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(form, el, `err-${id}`, "");
        }
      };

      const checkCheckbox = (id, msg) => {
        const el = form.querySelector(`#${id}`);
        if (!el) return;
        if (!el.checked) {
          setFieldError(form, el, `err-${id}`, msg);
          isValid = false;
          if (!firstInvalid) firstInvalid = el;
        } else {
          setFieldError(form, el, `err-${id}`, "");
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
      } else if (formType === "page-membresia") {
        checkRequiredText("pmem-nombre", "su nombre y apellidos", 3);
        checkEmail("pmem-correo");
        checkRequiredText("pmem-universidad", "su universidad o institución", 2);
        checkRequiredText("pmem-perfil", "una modalidad de interés", 1);
        checkCheckbox("pmem-acepto", "Debe confirmar su conformidad para continuar.");
      } else if (formType === "page-contacto") {
        checkRequiredText("pcon-nombre", "su nombre y apellidos", 3);
        checkEmail("pcon-correo");
        checkRequiredText("pcon-asunto", "un asunto de consulta", 1);
        checkRequiredText("pcon-mensaje", "un mensaje de al menos 10 caracteres", 10);
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const successMap = {
        inscripcion: {
          title: "Solicitud de inscripción registrada",
          text: "Sus datos fueron validados correctamente para la actividad seleccionada."
        },
        consultas: {
          title: "Consulta validada con éxito",
          text: "Su mensaje está listo para ser atendido por el equipo institucional de CEFARC."
        },
        "page-contacto": {
          title: "Consulta validada con éxito",
          text: "Su mensaje está listo para ser remitido a cefarccirculodeestudios@gmail.com."
        },
        boletin: {
          title: "Suscripción al boletín confirmada",
          text: "Su correo electrónico quedó validado para recibir las novedades académicas de CEFARC."
        },
        membresia: {
          title: "Preinscripción de membresía registrada",
          text: "Agradecemos su interés en integrar los grupos permanentes de investigación y formación de CEFARC."
        },
        "page-membresia": {
          title: "Postulación registrada localmente",
          text: "Agradecemos su interés en la convocatoria semestral de CEFARC. Sus datos pasaron la validación correctamente."
        }
      };

      const msg = successMap[formType] || {
        title: "Formulario validado",
        text: "La información se procesó correctamente."
      };

      onSuccess(msg, form);
    });
  };

  /* ------------------------------------------------------------------------
     Formularios embebidos (membresia.html y contacto.html)
     ------------------------------------------------------------------------ */

  document.querySelectorAll("[data-inline-form]").forEach((form) => {
    attachFormHandler(form, (msg, targetForm) => {
      const formType = targetForm.getAttribute("data-form-type");

      if (formType === "page-membresia") {
        const submitBtn = targetForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : "Enviar postulación";
        const existingError = targetForm.querySelector("[data-submit-error]");
        if (existingError) existingError.remove();

        const nombre = targetForm.querySelector("#pmem-nombre")?.value.trim() || "";
        const correo = targetForm.querySelector("#pmem-correo")?.value.trim() || "";
        const universidad = targetForm.querySelector("#pmem-universidad")?.value.trim() || "";
        const perfil = targetForm.querySelector("#pmem-perfil")?.value || "";
        const comision = targetForm.querySelector("#pmem-comision")?.value || "";
        const honey = targetForm.querySelector('input[name="_honey"]')?.value || "";

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Enviando postulación...";
        }

        const payload = {
          "Nombre y apellidos": nombre,
          "Correo electrónico": correo,
          "Universidad o institución": universidad,
          "Modalidad de interés": perfil,
          "Grupo de investigación preferente": comision,
          "Declaración aceptada": "Sí",
          "_subject": `Nueva postulación CEFARC — ${nombre}`,
          "_replyto": correo,
          "_template": "table",
          "_captcha": "false",
          "_honey": honey
        };

        fetch("https://formsubmit.co/ajax/cefarccirculodeestudios@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload)
        })
          .then(async (response) => {
            let data = {};
            try {
              data = await response.json();
            } catch (e) {
              data = {};
            }
            if (!response.ok || data.success === "false" || data.success === false) {
              throw new Error(data.message || "No se pudo completar el envío automático.");
            }
            const resultEl = document.createElement("div");
            resultEl.className = "form-success";
            resultEl.setAttribute("role", "status");
            resultEl.setAttribute("aria-live", "polite");
            resultEl.innerHTML = `
              <h3 class="form-success__title">Postulación enviada con éxito</h3>
              <p class="form-success__text">Gracias por postular a CEFARC. Tu información fue enviada correctamente a <strong>cefarccirculodeestudios@gmail.com</strong>.</p>
              <div class="modal-actions" style="justify-content:flex-start;">
                <button type="button" class="btn btn--outline-dark btn--sm" data-reset-inline>Enviar otra postulación</button>
              </div>
            `;
            const wrapper = targetForm.parentElement;
            targetForm.hidden = true;
            wrapper.appendChild(resultEl);

            if (typeof showToast === "function") {
              showToast("Postulación enviada a cefarccirculodeestudios@gmail.com.");
            }

            const resetBtn = resultEl.querySelector("[data-reset-inline]");
            resetBtn.addEventListener("click", () => {
              resultEl.remove();
              targetForm.reset();
              targetForm.hidden = false;
              const firstInput = targetForm.querySelector("input, select, textarea");
              if (firstInput) firstInput.focus();
            });
          })
          .catch(() => {
            const subject = encodeURIComponent(`Nueva postulación CEFARC — ${nombre}`);
            const body = encodeURIComponent(
              [
                "Hola, equipo de CEFARC:",
                "",
                "Remito mis datos de postulación:",
                `- Nombre y apellidos: ${nombre}`,
                `- Correo electrónico: ${correo}`,
                `- Universidad o institución: ${universidad}`,
                `- Modalidad de interés: ${perfil}`,
                `- Grupo de investigación preferente: ${comision}`,
                "- Declaración aceptada: Sí"
              ].join("\n")
            );
            const mailtoUrl = `mailto:cefarccirculodeestudios@gmail.com?subject=${subject}&body=${body}`;

            const errBox = document.createElement("div");
            errBox.setAttribute("role", "alert");
            errBox.setAttribute("data-submit-error", "true");
            errBox.style.cssText =
              "margin-bottom:1rem;padding:0.85rem 1rem;border:1px solid var(--color-error);background:#FDF2F3;color:var(--color-navy);font-size:0.9rem;border-radius:var(--radius-sm);";
            errBox.innerHTML = `
              <p style="margin:0 0 0.5rem;"><strong>No se pudo completar el envío automático.</strong> Sus datos siguen aquí para que no los pierda. Puede intentarlo nuevamente o enviarlos directamente por correo:</p>
              <a href="${mailtoUrl}" style="color:var(--color-cobalt);font-weight:600;text-decoration:underline;">Abrir correo con mis datos listos para cefarccirculodeestudios@gmail.com</a>
            `;
            targetForm.insertBefore(errBox, targetForm.querySelector(".form__footer"));
          })
          .finally(() => {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = originalBtnText;
            }
          });
        return;
      }

      const resultEl = document.createElement("div");
      resultEl.className = "form-success";
      resultEl.setAttribute("role", "status");
      resultEl.setAttribute("aria-live", "polite");
      resultEl.innerHTML = `
        <h3 class="form-success__title">${escapeHtml(msg.title)}</h3>
        <p class="form-success__text">${escapeHtml(msg.text)}</p>
        <p class="form-success__note">
          Nota técnica (GitHub Pages): este sitio es estático. Para recibir envíos en tiempo real, conecte el formulario a Formspree, Google Forms o escriba directamente a <strong>${escapeHtml(DATA.site.email)}</strong>.
        </p>
        <div class="modal-actions" style="justify-content:flex-start;">
          <button type="button" class="btn btn--outline-dark btn--sm" data-reset-inline>Enviar otro registro</button>
        </div>
      `;
      const wrapper = targetForm.parentElement;
      targetForm.hidden = true;
      wrapper.appendChild(resultEl);

      const resetBtn = resultEl.querySelector("[data-reset-inline]");
      resetBtn.addEventListener("click", () => {
        resultEl.remove();
        targetForm.reset();
        targetForm.hidden = false;
        const firstInput = targetForm.querySelector("input, select, textarea");
        if (firstInput) firstInput.focus();
      });
    });
  });

  /* ------------------------------------------------------------------------
     Contenido de modales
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
              CEFARC se gobierna bajo principios de colegialidad, alternancia directiva y mérito académico.
            </p>
            <ul class="modal-list">
              <li><strong>Dirección General:</strong> Gabriel Alejandro Cruz Vega · Universidad Privada Antenor Orrego - UPAO · gabrielalejandrocruzvega@gmail.com</li>
              <li><strong>Secretaría General:</strong> Luis Sebastian Crespo Herrera · Universidad Privada Antenor Orrego - UPAO · luiscrespo2705@gmail.com</li>
            </ul>
            <div class="modal-actions">
              <a class="btn btn--outline-dark btn--sm" href="./quienes-somos.html#directorio">Ver directorio completo</a>
              <button type="button" class="btn btn--primary btn--sm" data-close-modal>Cerrar</button>
            </div>
          `
        };

      case "publicacion":
        return {
          eyebrow: "Publicación institucional",
          title: "Blog CEFARC - Edición 2027",
          html: `
            <p class="modal-text">
              El <em>Blog CEFARC de Arbitraje y Resolución de Conflictos</em> constituye el espacio de difusión académica y doctrinal de CEFARC. Reúne artículos breves, análisis de laudos relevantes y ensayos sobre mecanismos alternativos de solución de controversias.
            </p>
            <ul class="modal-list">
              <li><strong>Periodicidad:</strong> Publicación digital continua de acceso abierto.</li>
              <li><strong>Líneas temáticas:</strong> Arbitraje comercial, contratación pública, arbitraje de inversiones, mediación, negociación y JRD.</li>
              <li><strong>Cierre de recepción:</strong> [Fecha de cierre de convocatoria].</li>
              <li><strong>Envío de manuscritos:</strong> cefarccirculodeestudios@gmail.com</li>
            </ul>
            <div class="modal-actions">
              <a class="btn btn--outline-dark btn--sm" href="./blog.html">Ir al Blog</a>
              <button type="button" class="btn btn--primary btn--sm" data-open-modal="lineamientos">Ver lineamientos</button>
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
              <a class="btn btn--outline-dark btn--sm" href="./investigacion.html#lineamientos">Ver página completa</a>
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
              El presente sitio web estático de CEFARC no utiliza rastreadores publicitarios ni cookies de terceros. Los datos ingresados en los formularios se validan únicamente de forma local en su navegador hasta que la institución conecte un servicio receptor oficial.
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

      case "news": {
        const newsId = triggerEl?.getAttribute("data-open-news");
        const item = DATA.news.find((n) => n.id === newsId);
        if (!item) return null;
        return {
          eyebrow: `${item.category} · ${item.date}`,
          title: item.title,
          html: `
            ${item.body.map((p) => `<p class="modal-text">${escapeHtml(p)}</p>`).join("")}
            <div class="modal-actions">
              ${item.ctaLink ? `<a class="btn btn--outline-dark btn--sm" href="${escapeHtml(item.ctaLink)}">${escapeHtml(item.ctaLabel || "Ver más")}</a>` : ""}
              <button type="button" class="btn btn--primary btn--sm" data-close-modal>Cerrar</button>
            </div>
          `
        };
      }

      default:
        return null;
    }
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
    setDropdownState(false);

    modalEyebrow.textContent = config.eyebrow;
    modalTitle.textContent = config.title;
    modalBody.innerHTML = config.html;

    const form = modalBody.querySelector("#modal-form");
    if (form) {
      attachFormHandler(form, (msg) => {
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

    const newsTrigger = event.target.closest("[data-open-news]");
    if (newsTrigger) {
      event.preventDefault();
      openModal("news", newsTrigger);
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
      } else if (dropdownMenu && !dropdownMenu.hidden) {
        setDropdownState(false);
        dropdownToggle.focus();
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

  /* ------------------------------------------------------------------------
     Vistas dinámicas multipágina
     ------------------------------------------------------------------------ */

  /* 1. Blog CEFARC (blog.html) */
  const blogFeed = document.getElementById("blog-feed");
  if (blogFeed) {
    const searchInput = document.getElementById("blog-search");
    const countEl = document.getElementById("blog-count");
    const chipButtons = Array.from(document.querySelectorAll("[data-blog-category]"));
    let activeCategory = "Todos";

    const renderBlog = () => {
      const q = normalizeText(searchInput?.value || "");
      const filtered = DATA.articles.filter((article) => {
        const matchCat = activeCategory === "Todos" || article.category === activeCategory;
        if (!matchCat) return false;
        if (!q) return true;
        const haystack = normalizeText(
          `${article.title} ${article.excerpt} ${article.category} ${article.author.name} ${article.author.role}`
        );
        return haystack.includes(q);
      });

      if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "artículo publicado" : "artículos publicados"}`;
      }

      if (!filtered.length) {
        blogFeed.innerHTML = `
          <div class="empty-state">
            <h3 class="empty-state__title">No se encontraron artículos</h3>
            <p class="empty-state__text">Pruebe con otro término de búsqueda o seleccione la categoría «Todos».</p>
          </div>
        `;
        return;
      }

      blogFeed.innerHTML = filtered
        .map(
          (article) => `
            <article class="article-card">
              <div class="article-card__meta">
                <span>${escapeHtml(article.category)}</span>
                <span class="article-card__date">${escapeHtml(article.date)} · ${escapeHtml(article.readingTime)}</span>
              </div>
              <h2 class="article-card__title">
                <a href="./articulo.html?slug=${encodeURIComponent(article.slug)}">${escapeHtml(article.title)}</a>
              </h2>
              <p class="article-card__excerpt">${escapeHtml(article.excerpt)}</p>
              <div class="article-card__footer">
                <div class="author-inline">
                  <span class="author-avatar" aria-hidden="true">${escapeHtml(article.author.initials)}</span>
                  <div>
                    <p class="author-inline__name">${escapeHtml(article.author.name)}</p>
                    <p class="author-inline__role">${escapeHtml(article.author.role)}</p>
                  </div>
                </div>
                <a class="link-arrow link-arrow--cobalt" href="./articulo.html?slug=${encodeURIComponent(article.slug)}">
                  Leer artículo <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          `
        )
        .join("");
    };

    chipButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-blog-category") || "Todos";
        chipButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderBlog();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderBlog);
    renderBlog();
  }

  /* 2. Lector de artículo individual (articulo.html) */
  const articleRoot = document.getElementById("article-root");
  if (articleRoot && DATA.articles.length) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const article = DATA.articles.find((a) => a.slug === slug) || DATA.articles[0];

    document.title = `${article.title} — Blog CEFARC`;

    const formatParagraphWithFootnotes = (text) => {
      const escaped = escapeHtml(text);
      return escaped.replace(/\[(\d+)\]/g, (_, num) => {
        return `<sup class="footnote-ref" id="fnref-${num}"><a href="#fn-${num}" aria-label="Ver nota al pie ${num}">[${num}]</a></sup>`;
      });
    };

    const tocItems = article.sections
      .map(
        (sec) => `<li><a class="article-toc__link" href="#${escapeHtml(sec.id)}">${escapeHtml(sec.heading)}</a></li>`
      )
      .join("");

    const sectionMarkup = article.sections
      .map(
        (sec) => `
          <section class="article-prose__section" id="${escapeHtml(sec.id)}">
            <h2 class="article-prose__heading">${escapeHtml(sec.heading)}</h2>
            ${sec.paragraphs.map((p) => `<p>${formatParagraphWithFootnotes(p)}</p>`).join("")}
          </section>
        `
      )
      .join("");

    const footnotesMarkup = article.footnotes.length
      ? `
        <aside class="footnotes" id="notas" aria-labelledby="footnotes-heading">
          <h2 class="footnotes__title" id="footnotes-heading">Notas y referencias</h2>
          <ol class="footnotes__list">
            ${article.footnotes
              .map(
                (fn) => `
                  <li class="footnotes__item" id="fn-${fn.num}">
                    <strong>[${fn.num}]</strong> ${escapeHtml(fn.text)}
                    <a class="footnote-back" href="#fnref-${fn.num}" aria-label="Volver al texto en nota ${fn.num}">↩</a>
                  </li>
                `
              )
              .join("")}
          </ol>
        </aside>
      `
      : "";

    const related = DATA.articles.filter((a) => a.slug !== article.slug).slice(0, 2);

    articleRoot.innerHTML = `
      <section class="page-hero">
        <div class="hero__backdrop" aria-hidden="true"></div>
        <div class="container page-hero__inner" style="max-width:880px;">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <ol class="breadcrumb__list">
              <li><a class="breadcrumb__link" href="./index.html">Inicio</a></li>
              <li class="breadcrumb__sep" aria-hidden="true">/</li>
              <li><a class="breadcrumb__link" href="./blog.html">Blog</a></li>
              <li class="breadcrumb__sep" aria-hidden="true">/</li>
              <li aria-current="page">${escapeHtml(article.category)}</li>
            </ol>
          </nav>
          <p class="eyebrow eyebrow--accent-light">${escapeHtml(article.category)} · ${escapeHtml(article.date)} · ${escapeHtml(article.readingTime)}</p>
          <h1 class="page-hero__title">${escapeHtml(article.title)}</h1>
          <div class="article-hero-author">
            <span class="author-avatar author-avatar--light" aria-hidden="true">${escapeHtml(article.author.initials)}</span>
            <div>
              <p class="article-hero-author__name">${escapeHtml(article.author.name)}</p>
              <p class="article-hero-author__bio">${escapeHtml(article.author.bio)}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--light">
        <div class="container article-layout">
          <aside class="article-toc" aria-label="Índice del artículo">
            <h2 class="article-toc__title">Contenido</h2>
            <ul class="article-toc__list">
              ${tocItems}
              ${article.footnotes.length ? `<li><a class="article-toc__link" href="#notas">Notas y referencias</a></li>` : ""}
            </ul>
            <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--color-border-light);">
              <a class="link-arrow link-arrow--cobalt" href="./blog.html">← Volver al Blog</a>
            </div>
          </aside>

          <article class="article-prose">
            ${sectionMarkup}
            ${footnotesMarkup}
          </article>
        </div>
      </section>

      <section class="section section--light" style="border-top:1px solid var(--color-border-light);padding-top:3.5rem;">
        <div class="container">
          <p class="eyebrow eyebrow--cobalt">Lecturas relacionadas</p>
          <h2 class="section__title" style="font-size:1.75rem;">Más publicaciones del Blog CEFARC</h2>
          <div class="related-grid">
            ${related
              .map(
                (rel) => `
                  <article class="article-card" style="padding:1.5rem;">
                    <div class="article-card__meta">
                      <span>${escapeHtml(rel.category)}</span>
                      <span class="article-card__date">${escapeHtml(rel.date)}</span>
                    </div>
                    <h3 class="article-card__title" style="font-size:1.22rem;">
                      <a href="./articulo.html?slug=${encodeURIComponent(rel.slug)}">${escapeHtml(rel.title)}</a>
                    </h3>
                    <div style="margin-top:1rem;">
                      <a class="link-arrow link-arrow--cobalt" href="./articulo.html?slug=${encodeURIComponent(rel.slug)}">Leer artículo <span aria-hidden="true">→</span></a>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* 3. Directorio de miembros (quienes-somos.html) */
  const directoryGrid = document.getElementById("directory-grid");
  if (directoryGrid) {
    const searchInput = document.getElementById("directory-search");
    const filterSelect = document.getElementById("directory-filter");
    const countEl = document.getElementById("directory-count");

    const renderDirectory = () => {
      const q = normalizeText(searchInput?.value || "");
      const cat = filterSelect?.value || "Todos";

      const filtered = DATA.members.filter((m) => {
        const matchCat = cat === "Todos" || m.category === cat;
        if (!matchCat) return false;
        if (!q) return true;
        return normalizeText(`${m.name} ${m.role} ${m.category} ${m.affiliation} ${m.bio}`).includes(q);
      });

      if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "perfil mostrado" : "perfiles mostrados"}`;
      }

      if (!filtered.length) {
        directoryGrid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h3 class="empty-state__title">Sin coincidencias en el directorio</h3>
            <p class="empty-state__text">Ajuste el texto de búsqueda o cambie el filtro de categoría.</p>
          </div>
        `;
        return;
      }

      directoryGrid.innerHTML = filtered
        .map(
          (m) => `
            <article class="member-card">
              <div class="member-card__head">
                <span class="author-avatar" aria-hidden="true">${escapeHtml(m.initials)}</span>
                <div>
                  <p class="member-card__category">${escapeHtml(m.category)}</p>
                  <h3 class="member-card__name">${escapeHtml(m.name)}</h3>
                </div>
              </div>
              <div>
                <p class="member-card__role">${escapeHtml(m.role)}</p>
                <p class="member-card__affiliation">${escapeHtml(m.affiliation)}</p>
              </div>
              <p class="member-card__bio">${escapeHtml(m.bio)}</p>
              ${m.email ? `<a class="member-card__email" href="mailto:${escapeHtml(m.email)}">${escapeHtml(m.email)}</a>` : ""}
            </article>
          `
        )
        .join("");
    };

    if (searchInput) searchInput.addEventListener("input", renderDirectory);
    if (filterSelect) filterSelect.addEventListener("change", renderDirectory);
    renderDirectory();
  }

  /* 4. Portal de Actualidad (actualidad.html) */
  const newsFeed = document.getElementById("news-feed");
  if (newsFeed) {
    const searchInput = document.getElementById("news-search");
    const countEl = document.getElementById("news-count");
    const chips = Array.from(document.querySelectorAll("[data-news-category]"));
    let activeCat = "Todos";

    const renderNews = () => {
      const q = normalizeText(searchInput?.value || "");
      const filtered = DATA.news.filter((item) => {
        const matchCat = activeCat === "Todos" || item.category === activeCat;
        if (!matchCat) return false;
        if (!q) return true;
        return normalizeText(`${item.title} ${item.summary} ${item.category}`).includes(q);
      });

      if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "publicación" : "publicaciones"}`;
      }

      if (!filtered.length) {
        newsFeed.innerHTML = `
          <div class="empty-state">
            <h3 class="empty-state__title">Sin comunicados coincidentes</h3>
            <p class="empty-state__text">Intente con otra búsqueda o seleccione «Todos».</p>
          </div>
        `;
        return;
      }

      newsFeed.innerHTML = filtered
        .map(
          (item) => `
            <article class="article-card">
              <div class="article-card__meta">
                <span>${escapeHtml(item.category)}</span>
                <span class="article-card__date">${escapeHtml(item.date)}</span>
              </div>
              <h2 class="article-card__title">${escapeHtml(item.title)}</h2>
              <p class="article-card__excerpt">${escapeHtml(item.summary)}</p>
              <div class="article-card__footer">
                <button type="button" class="link-arrow link-arrow--cobalt" data-open-news="${escapeHtml(item.id)}">
                  Leer comunicado <span aria-hidden="true">→</span>
                </button>
                ${item.ctaLink ? `<a class="link-arrow link-arrow--cobalt" href="${escapeHtml(item.ctaLink)}">${escapeHtml(item.ctaLabel)} <span aria-hidden="true">→</span></a>` : ""}
              </div>
            </article>
          `
        )
        .join("");
    };

    chips.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-news-category") || "Todos";
        chips.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderNews();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderNews);
    renderNews();
  }

  /* 5. Formación: agenda filtrable + carrusel de sesiones (formacion.html) */
  const eventsFeed = document.getElementById("events-feed");
  if (eventsFeed) {
    const chips = Array.from(document.querySelectorAll("[data-event-category]"));
    let activeCat = "Todos";

    const renderEvents = () => {
      const filtered = DATA.events.filter(
        (ev) => activeCat === "Todos" || ev.category === activeCat
      );

      eventsFeed.innerHTML = filtered
        .map(
          (ev) => `
            <article class="event-row" role="listitem">
              <div class="event-date" aria-label="${escapeHtml(ev.ariaDate)}">
                <span class="event-date__day">${escapeHtml(ev.day)}</span>
                <span class="event-date__month">${escapeHtml(ev.month)}</span>
              </div>
              <div class="event-info">
                <p class="event-info__category">${escapeHtml(ev.category)}</p>
                <h3 class="event-info__title">${escapeHtml(ev.title)}</h3>
                <p class="event-info__meta">${escapeHtml(ev.meta)}</p>
              </div>
              <div class="event-action">
                <button
                  type="button"
                  class="link-arrow link-arrow--cobalt"
                  data-open-modal="inscripcion"
                  data-event="${escapeHtml(ev.modalValue)}"
                >
                  Inscripciones <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          `
        )
        .join("");
    };

    chips.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-event-category") || "Todos";
        chips.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderEvents();
      });
    });

    renderEvents();
  }

  const sessionsTrack = document.getElementById("sessions-track");
  if (sessionsTrack) {
    sessionsTrack.innerHTML = DATA.sessions
      .map(
        (s) => `
          <article class="session-card">
            <div>
              <p class="session-card__tag">${escapeHtml(s.tag)}</p>
              <h3 class="session-card__title">${escapeHtml(s.title)}</h3>
              <p class="session-card__meta">${escapeHtml(s.meta)}</p>
              <p class="session-card__summary">${escapeHtml(s.summary)}</p>
            </div>
            <p class="session-card__footer">${escapeHtml(s.linkLabel)}</p>
          </article>
        `
      )
      .join("");

    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        sessionsTrack.scrollBy({ left: -340, behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        sessionsTrack.scrollBy({ left: 340, behavior: "smooth" });
      });
    }
  }

  /* 6. Investigación y documentos (investigacion.html) */
  const researchGroupsEl = document.getElementById("research-groups");
  if (researchGroupsEl) {
    researchGroupsEl.innerHTML = DATA.researchGroups
      .map(
        (g) => `
          <article class="research-card">
            <span class="research-card__num" aria-hidden="true">${escapeHtml(g.number)}</span>
            <h3 class="research-card__title">${escapeHtml(g.title)}</h3>
            <p class="research-card__text">${escapeHtml(g.text)}</p>
          </article>
        `
      )
      .join("");
  }

  const papersEl = document.getElementById("institutional-papers");
  if (papersEl) {
    papersEl.innerHTML = DATA.institutionalPapers
      .map(
        (p) => `
          <article class="doc-row">
            <div>
              <p class="doc-row__eyebrow">${escapeHtml(p.type)} · ${escapeHtml(p.date)}</p>
              <h3 class="doc-row__title">${escapeHtml(p.title)}</h3>
              <p class="doc-row__summary">${escapeHtml(p.summary)}</p>
            </div>
            <span class="doc-row__status">${escapeHtml(p.status)}</span>
          </article>
        `
      )
      .join("");
  }

  /* 7. Normativas institucionales (normativas.html) */
  const normativasEl = document.getElementById("normativas-docs");
  if (normativasEl) {
    normativasEl.innerHTML = DATA.regulations
      .map(
        (r) => `
          <article class="doc-row doc-row--light">
            <div>
              <p class="doc-row__eyebrow">${escapeHtml(r.code)}</p>
              <h3 class="doc-row__title">${escapeHtml(r.title)}</h3>
              <p class="doc-row__summary">${escapeHtml(r.summary)}</p>
            </div>
            <span class="doc-row__status">${escapeHtml(r.status)}</span>
          </article>
        `
      )
      .join("");
  }
})();
