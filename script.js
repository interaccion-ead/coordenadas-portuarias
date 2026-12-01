"use strict";

/*
  CATÁLOGO DE PROYECTOS — TALLER DE DISEÑO DE SERVICIOS 2026
  Los proyectos con URL se abren en una pestaña nueva.
  Los estudiantes sin URL conservan un enlace provisional y un mensaje informativo.
  Las previsualizaciones de cada grupo están en assets/previsualizaciones/por grupo/.
  Los GIF individuales disponibles se cargan desde assets/previsualizaciones/individual/.
  Para añadir otra previsualización, incorpora "preview" a la ficha del estudiante.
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
        "projectUrl": "https://flopimentelf.github.io/visualizaci-n-F-Pimentel/",
        "preview": "assets/previsualizaciones/individual/FlorenciaPimentel.gif"
      },
      {
        "name": "Fabián Flores",
        "projectUrl": "https://fabianfloreses.github.io/Visualizacion_Datos_Interactiva/",
        "preview": "assets/previsualizaciones/individual/FabianFlores.gif"
      },
      {
        "name": "Gloria García",
        "projectUrl": "https://gloria-garcia.github.io/Mitades-.-/",
        "preview": "assets/previsualizaciones/individual/GloriaGarcia.gif"
      },
      {
        "name": "Antonela Barría",
        "projectUrl": "https://antooonelab.github.io/lecturas-del-suelo/",
        "preview": "assets/previsualizaciones/individual/AntonelaBarria.gif"
      },
      {
        "name": "Amanda Garviso",
        "projectUrl": "https://amngarviso.github.io/visualizacion-web/",
        "preview": "assets/previsualizaciones/individual/AmandaGarviso.gif"
      },
      {
        "name": "Agustina Silva",
        "projectUrl": "https://aasc17.github.io/amplitud-barrio-puerto/",
        "preview": "assets/previsualizaciones/individual/AgustinaSilva.gif"
      },
      {
        "name": "Catalina González",
        "projectUrl": "https://cataagonz.github.io/Visuzalizaci-n-amplitud---Catalina-Gonz-lez/",
        "preview": "assets/previsualizaciones/individual/CatalinaGonzalez.gif"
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
        "name": "Matías Arce",
        "projectUrl": "https://matiasarcec.github.io/visualizacionarcematias/",
        "preview": "assets/previsualizaciones/individual/MatiasArceCordova.gif"
      },
      {
        "name": "Catalina Cabezas",
        "projectUrl": "https://kvtari.github.io/base-visualizacion-web/",
        "preview": "assets/previsualizaciones/individual/CatalinaCabezas.gif"
      },
      {
        "name": "Mateo Mackay",
        "projectUrl": "https://mmackay7exe.github.io/visualizacion_de_datos_interactiva_TDS2026_mm/",
        "preview": "assets/previsualizaciones/individual/MateoMackay.gif"
      },
      {
        "name": "Sofía Rojas",
        "projectUrl": "https://sofiarojasm01-creator.github.io/Perceocion-sonora-visualizacion-de-datos/",
        "preview": "assets/previsualizaciones/individual/SofiaRojas.gif"
      },
      {
        "name": "Sofía Vera",
        "projectUrl": "https://sofia0329.github.io/percepcion-sonora-V-B.A/",
        "preview": "assets/previsualizaciones/individual/SofiaVera.gif"
      },
      {
        "name": "Piera Ivelic",
        "projectUrl": "https://piera123.github.io/paisaje-sonoro/",
        "preview": "assets/previsualizaciones/individual/PieraIvelic.gif"
      },
      {
        "name": "Francisco Daniou",
        "projectUrl": "https://franciscodaniou.github.io/Marea-de-Resonancias/",
        "preview": "assets/previsualizaciones/individual/FranciscoDaniou.gif"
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
        "name": "Franchesca Salgado",
        "projectUrl": "https://ead-codigo-2025.github.io/Visualizaci-n-de-datos-franchescasalgado-88/",
        "preview": "assets/previsualizaciones/individual/FranchescaSalgado.gif"
      },
      {
        "name": "Misael Vergara",
        "projectUrl": "https://misver-c.github.io/Visualizaci-n-de-datos-interactiva-TDIS-2026/",
        "preview": "assets/previsualizaciones/individual/MisaelVergara.gif"
      },
      {
        "name": "Damián Maturana",
        "projectUrl": "https://damianmatu.github.io/Rumbos-escarpados/",
        "preview": "assets/previsualizaciones/individual/DamianMaturana.gif"
      },
      {
        "name": "Fernanda Moya",
        "projectUrl": "https://fernanda-mlep.github.io/base-visualizacion-web/",
        "preview": "assets/previsualizaciones/individual/FernandaMoya.png",
        "previewMode": "screenshot"
      },
      {
        "name": "Pascal Gratacós",
        "projectUrl": "https://pascalgratacos.github.io/ejercicios-pascal-gratac-s/visualizacion-emocion-dificultad/",
        "preview": "assets/previsualizaciones/individual/PascalGratacos.gif"
      },
      {
        "name": "Antonella Conley",
        "projectUrl": "https://antoconley.github.io/Tramas-del-transito-TDS/#portada",
        "preview": "assets/previsualizaciones/individual/AntonellaConley.gif",
        "previewMode": "landscape"
      },
      {
        "name": "Constanza Cruz",
        "projectUrl": "https://cony16clark.github.io/constanzacruz-investigacion-portuaria/",
        "preview": "assets/previsualizaciones/individual/ConstanzaCruz.gif"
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
        "name": "Paz Vega Soto",
        "projectUrl": "https://ppppvvss.github.io/Visualizaci-n-de-datos-interactiva-Paz-Vega-Soto/",
        "preview": "assets/previsualizaciones/individual/PazVega.gif"
      },
      {
        "name": "Denisse Navarro",
        "projectUrl": "https://denissenj26.github.io/Visualizacion-de-datos-TDS/",
        "preview": "assets/previsualizaciones/individual/DenisseNavarro.gif"
      },
      {
        "name": "Pedro Beltrán",
        "projectUrl": "https://pedropablob.github.io/Visualizacion-/",
        "preview": "assets/previsualizaciones/individual/PedroBeltran.gif"
      },
      {
        "name": "Gerardo Acevedo",
        "projectUrl": "https://gerardoacevedo19.github.io/Visualizacion-datos-Gerardo/",
        "preview": "assets/previsualizaciones/individual/GerardoAcevedo.gif"
      },
      {
        "name": "Paula Rosenthal",
        "projectUrl": "https://ead-codigo-2025.github.io/ejercicios-paurosenthal/caminar-por-sotomayor/",
        "preview": "assets/previsualizaciones/individual/PaulaRosenthal.gif"
      },
      {
        "name": "Muriel Sánchez",
        "projectUrl": "https://murisaanchez.github.io/visualizacio-n-de-datos/",
        "preview": "assets/previsualizaciones/individual/MurielSanchez.gif"
      }
    ]
  }
];

const container = document.getElementById("projectsContainer");
const gridBtn = document.getElementById("gridBtn");
const listBtn = document.getElementById("listBtn");
const studentContainer = document.getElementById("studentProjects");

function makePreview(previewUrl, description, prefix = "", statusText = "Previsualización pendiente") {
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
      "Previsualización pendiente"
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

// Solo los proyectos sin URL conservan enlaces provisionales accesibles.
// Los demás llevan directamente a la visualización publicada.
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

  message.textContent = `El proyecto de ${studentName} aún no tiene un enlace disponible.`;
  message.classList.add("visible");
  clearTimeout(projectMessageTimeout);
  projectMessageTimeout = setTimeout(() => {
    message.classList.remove("visible");
  }, 2800);
}

function configureStudentLink(element, student) {
  if (student.projectUrl) {
    // Enlace publicado: se utiliza tanto en la portada como en cada grupo.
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
      // Los proyectos disponibles abren la URL proporcionada.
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
    // Los proyectos disponibles abren su propia URL; los demás muestran un aviso.
    const card = document.createElement("a");
    card.className = "student-card student-card--linked";
    configureStudentLink(card, student);
    const preview = makePreview(student.preview, `Vista previa del proyecto de ${student.name}`, prefix, "Previsualización pendiente");
    // Ajustes específicos de encuadre, sin afectar al resto de las tarjetas.
    if (student.previewMode === "landscape" || student.previewMode === "screenshot") {
      preview.classList.add(`preview-frame--${student.previewMode}`);
    }
    card.appendChild(preview);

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
  gridBtn?.addEventListener("click", () => changeView("grid"));
  listBtn?.addEventListener("click", () => changeView("list"));
}
if (studentContainer) renderStudents();
setupModal();
