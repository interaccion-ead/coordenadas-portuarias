"use strict";

/*
  DATOS DE LOS CUATRO GRUPOS
  - preview (grupo): ruta opcional a imagen o GIF, desde el index principal.
  - preview (estudiante): ruta opcional a imagen o GIF, desde la raíz del sitio.
  - projectUrl (estudiante): enlace opcional al proyecto individual.
  Sin imagen se muestra el aviso provisional.
  Las 16 URL individuales permanecen desactivadas con projectUrl: null;
  sus direcciones originales están conservadas como comentarios junto a cada estudiante.
  Provisionalmente, los nombres sí son enlaces HTML (<a href="#">), pero
  hacer clic NO cambia de página ni modifica la URL: muestra un aviso discreto.
  Para publicar un enlace después: cambia null por la URL que figura comentada.
  ATENCIÓN: los comentarios de JavaScript también son visibles para quienes visitan un sitio público.
*/
const groups = [
  {
    "id": "grupo-1",
    "number": "01",
    "title": "Grupo 1",
    "subtitle": "Transiciones espaciales y perceptuales durante recorridos por sectores portuarios",
    "path": "grupo-1/index.html",
    // Previsualización de Grupo 1: GIF almacenado en assets/previsualizaciones/por grupo/
    "preview": "assets/previsualizaciones/por grupo/Grupo1-U3.TDS26.gif",
    "students": [
      {
        "name": "Florencia Pimentel",
        "projectUrl": null // projectUrl: "https://flopimentelf.github.io/visualizaci-n-F-Pimentel/" (desactivado temporalmente)
      },
      {
        "name": "Fabián Flores",
        "projectUrl": null // projectUrl: "https://fabianfloreses.github.io/Visualizacion_Datos_Interactiva/" (desactivado temporalmente)
      },
      {
        "name": "Gloria García"
      },
      {
        "name": "Antonela Barría",
        "projectUrl": null // projectUrl: "https://antooonelab.github.io/lecturas-del-suelo/" (desactivado temporalmente)
      },
      {
        "name": "Amanda Garviso"
      },
      {
        "name": "Agustina Silva",
        "projectUrl": null // projectUrl: "https://aasc17.github.io/amplitud-barrio-puerto/" (desactivado temporalmente)
      },
      {
        "name": "Catalina González",
        "projectUrl": null // projectUrl: "https://cataagonz.github.io/Visuzalizaci-n-amplitud---Catalina-Gonz-lez/" (desactivado temporalmente)
      }
    ]
  },
  {
    "id": "grupo-2",
    "number": "02",
    "title": "Grupo 2",
    "subtitle": "Visualizando la experiencia sonora de la ciudad puerto",
    "path": "grupo-2/index.html",
    "preview": "assets/previsualizaciones/por grupo/Grupo2-U3.TDS26.gif",
    "students": [
      {
        "name": "Matías Arce"
      },
      {
        "name": "Catalina Cabezas",
        "projectUrl": null // projectUrl: "https://kvtari.github.io/base-visualizacion-web/" (desactivado temporalmente)
      },
      {
        "name": "Mateo Mackay",
        "projectUrl": null // projectUrl: "https://mmackay7exe.github.io/visualizacion_de_datos_interactiva_TDS2026_mm/" (desactivado temporalmente)
      },
      {
        "name": "Sofía Rojas",
        "projectUrl": null // projectUrl: "https://sofiarojasm01-creator.github.io/Perceocion-sonora-visualizacion-de-datos/" (desactivado temporalmente)
      },
      {
        "name": "Sofía Vera"
      },
      {
        "name": "Piera Ivelic"
      },
      {
        "name": "Francisco Daniou",
        "projectUrl": null // projectUrl: "https://franciscodaniou.github.io/Marea-de-Resonancias/" (desactivado temporalmente)
      }
    ]
  },
  {
    "id": "grupo-3",
    "number": "03",
    "title": "Grupo 3",
    "subtitle": "Tramas del tránsito y percepción en el espacio urbano",
    "path": "grupo-3/index.html",
    "preview": "assets/previsualizaciones/por grupo/Grupo3-U3.TDS26.gif",
    "students": [
      {
        "name": "Franchesca Salgado"
      },
      {
        "name": "Misael Vergara",
        "projectUrl": null // projectUrl: "https://misver-c.github.io/Visualizaci-n-de-datos-interactiva-TDIS-2026/" (desactivado temporalmente)
      },
      {
        "name": "Damián Maturana"
      },
      {
        "name": "Fernanda Moya",
        "projectUrl": null // projectUrl: "https://fernanda-mlep.github.io/base-visualizacion-web/" (desactivado temporalmente)
      },
      {
        "name": "Pascal Gratacós",
        "projectUrl": null // projectUrl: "https://pascalgratacos.github.io/ejercicios-pascal-gratac-s/visualizacion-emocion-dificultad/" (desactivado temporalmente)
      },
      {
        "name": "Antonella Conley",
        "projectUrl": null // projectUrl: "https://antoconley.github.io/Tramas-del-transito-TDS/#portada" (desactivado temporalmente)
      },
      {
        "name": "Constanza Cruz"
      }
    ]
  },
  {
    "id": "grupo-4",
    "number": "04",
    "title": "Grupo 4",
    "subtitle": "Visualizando los flujos: movimiento, detención y comportamiento peatonal",
    "path": "grupo-4/index.html",
    "preview": "assets/previsualizaciones/por grupo/Grupo4-U3.TDS26.gif",
    "students": [
      {
        "name": "Paz Vega Soto"
      },
      {
        "name": "Denisse Navarro"
      },
      {
        "name": "Pedro Beltrán",
        "projectUrl": null // projectUrl: "https://pedropablob.github.io/Visualizacion-/" (desactivado temporalmente)
      },
      {
        "name": "Gerardo Acevedo"
      },
      {
        "name": "Paula Rosenthal",
        "projectUrl": null // projectUrl: "https://ead-codigo-2025.github.io/ejercicios-paurosenthal/caminar%20por%20sotomayor/" (desactivado temporalmente)
      },
      {
        "name": "Muriel Sánchez",
        "projectUrl": null // projectUrl: "https://murisaanchez.github.io/visualizacio-n-de-datos/" (desactivado temporalmente)
      }
    ]
  }
];

const container = document.getElementById("projectsContainer");
const gridBtn = document.getElementById("gridBtn");
const listBtn = document.getElementById("listBtn");
const studentContainer = document.getElementById("studentProjects");
const countdownElement = document.getElementById("countdown");
const countdownTarget = new Date("2026-11-30T00:00:00-03:00");

function makePreview(previewUrl, description, prefix = "", statusText = "Visualización en proceso") {
  const wrapper = document.createElement("div");
  wrapper.className = "preview-frame";

  function showStatus() {
    const status = document.createElement("span");
    status.className = "preview-status";
    status.textContent = statusText;
    wrapper.classList.add("preview-frame--empty");
    wrapper.replaceChildren(status);
  }

  if (previewUrl) {
    const image = document.createElement("img");
    image.alt = description;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", showStatus, { once: true });
    image.src = prefix + previewUrl;
    wrapper.appendChild(image);
  } else {
    showStatus();
  }

  return wrapper;
}

function updateCountdown() {
  if (!countdownElement) return;

  const now = new Date();
  const diff = countdownTarget - now;

  if (diff <= 0) {
    countdownElement.textContent = "Fecha prevista alcanzada";
    return;
  }

  const totalMinutes = Math.floor(diff / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  countdownElement.textContent =
    `Faltan ${days} días · ${hours} horas · ${minutes} minutos`;
}

function renderGrid() {
  if (!container) return;
  container.replaceChildren();
  container.className = "projects grid-view";

  groups.forEach(group => {
    // La tarjeta de grupo y los enlaces de estudiantes son hermanos:
    // no se anidan etiquetas <a> dentro de otras etiquetas <a>.
    const item = document.createElement("article");
    item.className = "project-item";

    const groupLink = document.createElement("a");
    groupLink.className = "project-card";
    groupLink.href = group.path;
    groupLink.setAttribute("aria-label", `Ver ${group.title}`);
    groupLink.appendChild(makePreview(
      group.preview,
      `Vista previa de ${group.title}`,
      "",
      container.dataset.previewStatus || "Visualización en proceso"
    ));

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = group.title;
    groupLink.appendChild(title);
    item.appendChild(groupLink);

    const students = document.createElement("div");
    students.className = "project-grid-students";
    students.setAttribute("aria-label", `Integrantes de ${group.title}`);

    group.students.forEach(student => {
      const link = document.createElement("a");
      link.className = "student-project-link student-project-link--grid";
      configureStudentLink(link, student);

      const name = document.createElement("span");
      name.className = "student-link-name";
      name.textContent = student.name;
      link.appendChild(name);

      const arrow = document.createElement("span");
      arrow.className = "student-project-arrow";
      arrow.textContent = "↗";
      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      students.appendChild(link);
    });

    item.appendChild(students);
    container.appendChild(item);
  });
}

// Enlaces provisionales: son elementos <a> reales, accesibles mediante Tab y Enter.
// Mientras projectUrl esté vacío, se puede hacer clic sin navegar a otra página.
let projectMessageTimeout;
function showProjectMessage(studentName) {
  let message = document.getElementById("projectMessage");
  if (!message) {
    message = document.createElement("div");
    message.id = "projectMessage";
    message.className = "project-message";
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");
    document.body.appendChild(message);
  }

  message.textContent = `La visualización de ${studentName} está en proceso.`;
  message.classList.add("visible");
  clearTimeout(projectMessageTimeout);
  projectMessageTimeout = setTimeout(() => {
    message.classList.remove("visible");
  }, 2800);
}

function configureStudentLink(element, student) {
  if (student.projectUrl) {
    // Cuando se publique un proyecto, se activa su enlace real sin cambiar el HTML.
    element.href = student.projectUrl;
    if (/^https?:\/\//i.test(student.projectUrl)) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    return;
  }

  // href garantiza la interacción de un enlace con mouse y teclado.
  // preventDefault impide saltar al inicio, recargar o cambiar de URL.
  element.href = "#";
  element.addEventListener("click", event => {
    event.preventDefault();
    showProjectMessage(student.name);
  });
}

function renderList() {
  if (!container) return;
  container.replaceChildren();
  container.className = "projects list-view";

  groups.forEach(group => {
    const article = document.createElement("article");
    article.className = "category-card";

    // El título lleva a la página interior de cada grupo.
    const heading = document.createElement("h3");
    heading.className = "category-title";
    const groupLink = document.createElement("a");
    groupLink.href = group.path;
    groupLink.className = "category-title-link";
    groupLink.textContent = group.title;
    heading.appendChild(groupLink);
    article.appendChild(heading);

    const names = document.createElement("div");
    names.className = "category-students";

    group.students.forEach(student => {
      // Mismos nombres y flechas que en Grilla; el subrayado aparece al hover.
      // Mientras projectUrl sea null, el clic no cambia de página.
      const link = document.createElement("a");
      link.className = "student-project-link student-project-link--list";
      configureStudentLink(link, student);

      const name = document.createElement("span");
      name.className = "student-link-name";
      name.textContent = student.name;
      link.appendChild(name);

      const arrow = document.createElement("span");
      arrow.className = "student-project-arrow";
      arrow.textContent = "↗";
      arrow.setAttribute("aria-hidden", "true");
      link.appendChild(arrow);
      names.appendChild(link);
    });

    article.appendChild(names);
    container.appendChild(article);
  });
}

let viewChangeTimeout;
function changeView(view) {
  if (!container || !gridBtn || !listBtn) return;
  clearTimeout(viewChangeTimeout);
  container.classList.add("is-changing");

  viewChangeTimeout = setTimeout(() => {
    if (view === "list") renderList();
    else renderGrid();

    const inGrid = view !== "list";
    gridBtn.classList.toggle("active", inGrid);
    listBtn.classList.toggle("active", !inGrid);
    gridBtn.setAttribute("aria-pressed", String(inGrid));
    listBtn.setAttribute("aria-pressed", String(!inGrid));
    requestAnimationFrame(() => container.classList.remove("is-changing"));
  }, 180);
}

function renderStudents() {
  if (!studentContainer) return;
  const group = groups.find(item => item.id === studentContainer.dataset.groupId);
  if (!group) return;
  const prefix = studentContainer.dataset.assetsPrefix || "";
  studentContainer.replaceChildren();

  group.students.forEach(student => {
    // Igual que las tarjetas de Grilla: toda la tarjeta es clicable
    // y el nombre se subraya únicamente al pasar el mouse (o enfocar con teclado).
    // Hasta que se publiquen sus proyectos, responde al clic sin salir del grupo.
    const card = document.createElement("a");
    card.className = "student-card student-card--linked";
    configureStudentLink(card, student);
    card.appendChild(makePreview(student.preview, `Vista previa del proyecto de ${student.name}`, prefix, studentContainer.dataset.previewStatus || "Visualización en proceso"));

    const title = document.createElement("h3");
    title.className = "student-name";
    title.textContent = student.name;
    card.appendChild(title);
    studentContainer.appendChild(card);
  });
}

function setupModal() {
  const openModal = document.getElementById("openModal");
  const closeModal = document.getElementById("closeModal");
  const modalOverlay = document.getElementById("modalOverlay");
  const dialog = modalOverlay?.querySelector(".modal");
  if (!openModal || !closeModal || !modalOverlay || !dialog) return;

  function showModal() {
    modalOverlay.classList.add("visible");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModal.focus();
  }
  function hideModal() {
    modalOverlay.classList.remove("visible");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openModal.focus();
  }

  openModal.addEventListener("click", showModal);
  closeModal.addEventListener("click", hideModal);
  modalOverlay.addEventListener("click", event => {
    if (event.target === modalOverlay) hideModal();
  });
  modalOverlay.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      hideModal();
    }
    if (event.key === "Tab") {
      const focusables = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });
}

if (container) {
  // Permite abrir /index.html?vista=lista directamente, también desde cualquier grupo.
  if (new URLSearchParams(window.location.search).get("vista") === "lista") {
    renderList();
    gridBtn?.classList.remove("active");
    listBtn?.classList.add("active");
    gridBtn?.setAttribute("aria-pressed", "false");
    listBtn?.setAttribute("aria-pressed", "true");
  } else {
    renderGrid();
  }
  updateCountdown();
  setInterval(updateCountdown, 1000 * 30);
  gridBtn?.addEventListener("click", () => changeView("grid"));
  listBtn?.addEventListener("click", () => changeView("list"));
}
if (studentContainer) renderStudents();
setupModal();
