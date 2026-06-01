const STORAGE_KEY = "biodata-maker-people-v1";

const TEMPLATES = [
  {
    id: "floral-red",
    name: "Floral Ganesh",
    tone: "Reference",
    className: "template-floral",
  },
  {
    id: "royal-maroon",
    name: "Royal Maroon",
    tone: "Formal",
    className: "template-royal",
  },
  {
    id: "lotus-ivory",
    name: "Lotus Ivory",
    tone: "Elegant",
    className: "template-lotus",
  },
  {
    id: "emerald-line",
    name: "Emerald Line",
    tone: "Modern",
    className: "template-emerald",
  },
  {
    id: "peacock-teal",
    name: "Peacock Teal",
    tone: "Premium",
    className: "template-peacock",
  },
  {
    id: "sandal-center",
    name: "Sandal Center",
    tone: "Classic",
    className: "template-sandal",
  },
  {
    id: "sapphire-gold",
    name: "Sapphire Gold",
    tone: "Formal",
    className: "template-sapphire",
  },
  {
    id: "ivory-arch",
    name: "Ivory Arch",
    tone: "Soft",
    className: "template-arch",
  },
  {
    id: "gold-corner",
    name: "Gold Corner",
    tone: "Clean",
    className: "template-goldline",
  },
  {
    id: "ruby-columns",
    name: "Ruby Columns",
    tone: "Two column",
    className: "template-ruby",
  },
  {
    id: "midnight-bloom",
    name: "Midnight Bloom",
    tone: "Dark Premium",
    className: "template-midnight",
  },
  {
    id: "marigold-garden",
    name: "Marigold Garden",
    tone: "Traditional",
    className: "template-marigold",
  },
  {
    id: "rose-petal",
    name: "Rose Petal",
    tone: "Romantic",
    className: "template-rose",
  },
  {
    id: "lavender-dream",
    name: "Lavender Dream",
    tone: "Graceful",
    className: "template-lavender",
  },
  {
    id: "copper-mandala",
    name: "Copper Mandala",
    tone: "Ethnic",
    className: "template-copper",
  },
  {
    id: "saffron-diya",
    name: "Saffron Diya",
    tone: "Auspicious",
    className: "template-saffron",
  },
  {
    id: "mehndi-green",
    name: "Mehndi Green",
    tone: "Henna",
    className: "template-mehndi",
  },
  {
    id: "kumkum-red",
    name: "Kumkum Red",
    tone: "Bridal",
    className: "template-kumkum",
  },
  {
    id: "temple-gold",
    name: "Temple Gold",
    tone: "Sacred",
    className: "template-temple",
  },
  {
    id: "rajwadi-blue",
    name: "Rajwadi Blue",
    tone: "Royal",
    className: "template-rajwadi",
  },
];

const FIELD_GROUPS = [
  {
    title: "Personal Details",
    fields: [
      ["dateOfBirth", "Date Of Birth", "date"],
      ["placeOfBirth", "Place Of Birth", "text"],
      ["complexion", "Complexion", "text"],
      ["height", "Height", "text"],
      ["religion", "Religion", "text"],
      ["caste", "Caste", "text"],
      ["gotra", "Gotra", "text"],
      ["hobby", "Hobby", "textarea"],
      ["education", "Education", "textarea"],
    ],
  },
  {
    title: "Family Details",
    fields: [
      ["father", "Father", "text"],
      ["mother", "Mother", "text"],
      ["brothers", "Brothers", "text"],
      ["sisters", "Sisters", "text"],
    ],
  },
  {
    title: "Contact Details",
    fields: [
      ["contactPerson", "Contact Person", "text"],
      ["contactNumber", "Contact Number", "tel"],
      ["permanentAddress", "Permanent Address", "textarea"],
    ],
  },
];

const DEFAULT_PEOPLE = [
  {
    id: "person-priyanka",
    templateId: "floral-red",
    name: "Priyanka Sharma",
    gender: "female",
    photo: "",
    dateOfBirth: "1998-10-12",
    placeOfBirth: "Delhi",
    complexion: "Fair",
    height: "5.5ft",
    religion: "Hinduism",
    caste: "Brahmin - Gaur",
    gotra: "Kaushik",
    hobby: "Reading, Cooking, Traveling And Badminton",
    education: "MBA In Marketing From Symbiosis, Pune B.Com (Hons) From D.U.",
    father: "Mr. Rajesh Sharma (Civil Engineer)",
    mother: "Mrs. Sunita Sharma (Professor)",
    brothers: "1. Elder Brother ((Married))",
    sisters: "",
    contactPerson: "Mr. Rajesh Sharma (Father)",
    contactNumber: "+91 98765 43210",
    permanentAddress: "Flat No. 402, Signature Towers, Gurgaon, Haryana - 122002",
  },
  {
    id: "person-rahul",
    templateId: "floral-red",
    name: "Rahul Mehta",
    gender: "male",
    photo: "",
    dateOfBirth: "1995-04-18",
    placeOfBirth: "Ahmedabad",
    complexion: "Wheatish",
    height: "5.10ft",
    religion: "Hinduism",
    caste: "Vaishnav",
    gotra: "Vashishtha",
    hobby: "Music, Trekking, Cricket",
    education: "B.Tech Computer Science",
    father: "Mr. Mahesh Mehta (Business)",
    mother: "Mrs. Kavita Mehta (Homemaker)",
    brothers: "",
    sisters: "1. Younger Sister",
    contactPerson: "Mr. Mahesh Mehta (Father)",
    contactNumber: "+91 99887 77665",
    permanentAddress: "A-21, Shantivan Society, Ahmedabad, Gujarat - 380015",
  },
];

const state = {
  people: [],
  selectedId: "",
  filter: "all",
};

const elements = {
  addPerson: document.querySelector("#add-person"),
  deletePerson: document.querySelector("#delete-person"),
  resetData: document.querySelector("#reset-data"),
  downloadPdf: document.querySelector("#download-pdf"),
  personCount: document.querySelector("#person-count"),
  peopleList: document.querySelector("#people-list"),
  form: document.querySelector("#biodata-form"),
  dynamicFields: document.querySelector("#dynamic-fields"),
  photoUpload: document.querySelector("#photo-upload"),
  templatePicker: document.querySelector("#template-picker"),
  preview: document.querySelector("#biodata-preview"),
  previewName: document.querySelector("#preview-name"),
  filterButtons: [...document.querySelectorAll(".filter-button")],
};

function createId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `person-${Date.now()}-${Math.round(Math.random() * 10000)}`;
}

function clonePeople(people) {
  return people.map((person) => ({ ...person }));
}

function loadPeople() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return clonePeople(DEFAULT_PEOPLE);
  }

  try {
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length) {
      return parsed.map((person) => ({ ...emptyPerson(), ...person }));
    }
  } catch (error) {
    console.warn("Could not load saved biodata", error);
  }

  return clonePeople(DEFAULT_PEOPLE);
}

function savePeople() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.people));
}

function emptyPerson() {
  return {
    id: createId(),
    templateId: "floral-red",
    name: "New Biodata",
    gender: "female",
    photo: "",
    dateOfBirth: "",
    placeOfBirth: "",
    complexion: "",
    height: "",
    religion: "",
    caste: "",
    gotra: "",
    hobby: "",
    education: "",
    father: "",
    mother: "",
    brothers: "",
    sisters: "",
    contactPerson: "",
    contactNumber: "",
    permanentAddress: "",
  };
}

function selectedPerson() {
  return state.people.find((person) => person.id === state.selectedId) || state.people[0];
}

function initials(name) {
  return (name || "B")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function formatDate(value) {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-");
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthIndex = Number(month) - 1;

  if (!year || !month || !day || monthIndex < 0 || monthIndex > 11) {
    return value;
  }

  return `${Number(day)} ${monthNames[monthIndex]} ${year}`;
}

function valueFor(person, key) {
  if (key === "dateOfBirth") {
    return formatDate(person[key]);
  }

  return person[key] || "";
}

function renderPeopleList() {
  const filtered = state.people.filter((person) => state.filter === "all" || person.gender === state.filter);
  elements.peopleList.replaceChildren();
  elements.personCount.textContent = String(state.people.length);

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No people in this filter.";
    elements.peopleList.append(empty);
    return;
  }

  filtered.forEach((person) => {
    const item = document.createElement("button");
    item.className = `person-item${person.id === state.selectedId ? " active" : ""}`;
    item.type = "button";
    item.dataset.id = person.id;

    const avatar = document.createElement("span");
    avatar.className = `mini-avatar ${person.gender}`;
    avatar.textContent = initials(person.name);

    const copy = document.createElement("span");
    copy.className = "person-copy";

    const name = document.createElement("strong");
    name.textContent = person.name || "Untitled";

    const meta = document.createElement("span");
    meta.textContent = `${capitalize(person.gender)} · ${templateName(person.templateId)}`;

    copy.append(name, meta);
    item.append(avatar, copy);
    elements.peopleList.append(item);
  });
}

function renderTemplatePicker() {
  const person = selectedPerson();
  const activeTemplate = selectedTemplate(person.templateId);
  elements.templatePicker.replaceChildren();

  TEMPLATES.forEach((template) => {
    const button = document.createElement("button");
    button.className = `template-option ${template.className}${activeTemplate.id === template.id ? " active" : ""}`;
    button.type = "button";
    button.dataset.templateId = template.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(activeTemplate.id === template.id));

    const swatch = document.createElement("span");
    swatch.className = "template-swatch";
    swatch.setAttribute("aria-hidden", "true");

    const copy = document.createElement("span");
    copy.className = "template-copy";

    const name = document.createElement("strong");
    name.textContent = template.name;

    const tone = document.createElement("span");
    tone.textContent = template.tone;

    copy.append(name, tone);
    button.append(swatch, copy);
    elements.templatePicker.append(button);
  });
}

function renderForm() {
  const person = selectedPerson();
  if (!person) {
    return;
  }

  elements.form.elements.name.value = person.name || "";
  elements.form.elements.gender.value = person.gender || "female";
  elements.photoUpload.value = "";
  elements.dynamicFields.replaceChildren();

  FIELD_GROUPS.forEach((group) => {
    const section = document.createElement("section");
    section.className = "form-section";

    const heading = document.createElement("div");
    heading.className = "section-title";

    const title = document.createElement("h3");
    title.textContent = group.title;
    heading.append(title);

    const grid = document.createElement("div");
    grid.className = "field-grid";

    group.fields.forEach(([key, label, type]) => {
      const field = document.createElement("label");
      field.className = "field";

      const text = document.createElement("span");
      text.textContent = label;

      const input = type === "textarea" ? document.createElement("textarea") : document.createElement("input");
      input.name = key;
      input.value = person[key] || "";
      if (type !== "textarea") {
        input.type = type;
      } else {
        input.rows = 3;
      }

      field.append(text, input);
      grid.append(field);
    });

    section.append(heading, grid);
    elements.dynamicFields.append(section);
  });
}

function renderPreview() {
  const person = selectedPerson();
  if (!person) {
    return;
  }

  const template = selectedTemplate(person.templateId);
  const personalDetails = {
    ...FIELD_GROUPS[0],
    fields: [["name", "Name"], ...FIELD_GROUPS[0].fields],
  };

  elements.previewName.textContent = person.name || "Biodata";
  elements.preview.className = `biodata-sheet ${template.className}`;
  elements.preview.replaceChildren();

  const border = document.createElement("div");
  border.className = "sheet-border";

  const content = document.createElement("div");
  content.className = "sheet-content";

  const mantra = document.createElement("div");
  mantra.className = "mantra";
  mantra.textContent = "॥ श्री गणेशाय नमः ॥";

  const personal = renderPreviewSection(person, personalDetails, true);
  const family = renderPreviewSection(person, FIELD_GROUPS[1], false);
  const contact = renderPreviewSection(person, FIELD_GROUPS[2], false);

  content.append(mantra, personal, family, contact);
  border.append(content);
  elements.preview.append(...templateDecorations(template.id), border);
}

function createSunflower(size = 60) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("class", "sunflower");
  svg.setAttribute("aria-hidden", "true");

  // Outer petals (deep red)
  for (let i = 0; i < 8; i++) {
    const angle = (i * 360) / 8;
    const petal = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    petal.setAttribute("cx", 50);
    petal.setAttribute("cy", 22);
    petal.setAttribute("rx", 10);
    petal.setAttribute("ry", 20);
    petal.setAttribute("fill", "#c41e3a");
    petal.setAttribute("opacity", "0.95");
    petal.setAttribute("transform", `rotate(${angle} 50 50)`);
    svg.append(petal);
  }

  // Middle petals (bright red)
  for (let i = 0; i < 8; i++) {
    const angle = (i * 360) / 8 + 22.5;
    const petal = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    petal.setAttribute("cx", 50);
    petal.setAttribute("cy", 26);
    petal.setAttribute("rx", 9);
    petal.setAttribute("ry", 18);
    petal.setAttribute("fill", "#dc143c");
    petal.setAttribute("opacity", "0.9");
    petal.setAttribute("transform", `rotate(${angle} 50 50)`);
    svg.append(petal);
  }

  // Inner petals (crimson/pink)
  for (let i = 0; i < 8; i++) {
    const angle = (i * 360) / 8 + 11.25;
    const petal = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    petal.setAttribute("cx", 50);
    petal.setAttribute("cy", 32);
    petal.setAttribute("rx", 8);
    petal.setAttribute("ry", 15);
    petal.setAttribute("fill", "#e91e63");
    petal.setAttribute("opacity", "0.85");
    petal.setAttribute("transform", `rotate(${angle} 50 50)`);
    svg.append(petal);
  }

  // Core petals (deep pink/rose)
  for (let i = 0; i < 6; i++) {
    const angle = (i * 360) / 6;
    const petal = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    petal.setAttribute("cx", 50);
    petal.setAttribute("cy", 36);
    petal.setAttribute("rx", 7);
    petal.setAttribute("ry", 12);
    petal.setAttribute("fill", "#c2185b");
    petal.setAttribute("opacity", "0.9");
    petal.setAttribute("transform", `rotate(${angle} 50 50)`);
    svg.append(petal);
  }

  // Center circle
  const center = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  center.setAttribute("cx", 50);
  center.setAttribute("cy", 50);
  center.setAttribute("r", 10);
  center.setAttribute("fill", "#a01a42");
  svg.append(center);

  // Center highlights
  const highlight = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  highlight.setAttribute("cx", 50);
  highlight.setAttribute("cy", 50);
  highlight.setAttribute("r", 5);
  highlight.setAttribute("fill", "#d81b60");
  highlight.setAttribute("opacity", "0.7");
  svg.append(highlight);

  return svg;
}

function decorativeCorner(position) {
  const corner = document.createElement("div");
  corner.className = `floral-corner ${position}`;
  corner.setAttribute("aria-hidden", "true");

  // Create sunflowers with varying sizes
  const sunflowerSizes = [65, 48, 40, 28, 22, 18, 35, 42, 32];
  
  for (let index = 0; index < 9; index += 1) {
    const wrapper = document.createElement("div");
    wrapper.className = `sunflower-wrapper sunflower-${index + 1}`;
    wrapper.append(createSunflower(sunflowerSizes[index]));
    corner.append(wrapper);
  }

  // Add some green leaves
  for (let index = 0; index < 3; index += 1) {
    const leaf = document.createElement("span");
    leaf.className = `leaf leaf-${index + 1}`;
    corner.append(leaf);
  }

  return corner;
}

function templateDecorations(templateId) {
  if (templateId === "floral-red") {
    return [
      decorativeCorner("top-left"),
      decorativeCorner("top-right"),
      decorativeCorner("bottom-left"),
      decorativeCorner("bottom-right"),
    ];
  }

  const decor = document.createElement("div");
  decor.className = `template-decor ${templateId}`;
  decor.setAttribute("aria-hidden", "true");

  const counts = {
    "royal-maroon": 8,
    "lotus-ivory": 7,
    "emerald-line": 6,
    "peacock-teal": 9,
    "sandal-center": 8,
    "sapphire-gold": 9,
    "ivory-arch": 7,
    "gold-corner": 8,
    "ruby-columns": 8,
    "midnight-bloom": 10,
    "marigold-garden": 12,
    "rose-petal": 8,
    "lavender-dream": 9,
    "copper-mandala": 10,
    "saffron-diya": 10,
    "mehndi-green": 10,
    "kumkum-red": 10,
    "temple-gold": 10,
    "rajwadi-blue": 10,
  };

  for (let index = 0; index < (counts[templateId] || 0); index += 1) {
    const piece = document.createElement("span");
    piece.className = `decor-piece decor-piece-${index + 1}`;
    decor.append(piece);
  }

  return [decor];
}

function renderPreviewSection(person, group, hasPhoto) {
  const section = document.createElement("section");
  section.className = `preview-section${hasPhoto ? " with-photo" : ""}`;

  const title = document.createElement("h3");
  title.className = "preview-section-title";
  title.textContent = group.title;

  const mark = document.createElement("span");
  mark.className = "section-mark";
  mark.textContent = "*";
  title.prepend(mark);

  const body = document.createElement("div");
  body.className = "preview-section-body";

  const rows = document.createElement("dl");
  rows.className = "preview-rows";

  group.fields.forEach(([key, label]) => {
    const value = valueFor(person, key);
    if (!value && key === "sisters") {
      return;
    }

    const row = document.createElement("div");
    row.className = "preview-row";

    const term = document.createElement("dt");
    term.textContent = label;

    const colon = document.createElement("span");
    colon.className = "colon";
    colon.textContent = ":";

    const description = document.createElement("dd");
    description.textContent = value || "-";

    row.append(term, colon, description);
    rows.append(row);
  });

  body.append(rows);

  if (hasPhoto) {
    body.append(renderPortrait(person));
  }

  section.append(title, body);
  return section;
}

function renderPortrait(person) {
  const frame = document.createElement("div");
  frame.className = `portrait-frame ${person.gender}`;

  if (person.photo) {
    const image = document.createElement("img");
    image.src = person.photo;
    image.alt = `${person.name || "Biodata"} photo`;
    frame.append(image);
  } else {
    const fallback = document.createElement("span");
    fallback.textContent = initials(person.name);
    frame.append(fallback);
  }

  return frame;
}

function renderAll() {
  renderPeopleList();
  renderTemplatePicker();
  renderForm();
  renderPreview();
}

function updatePerson(key, value) {
  const person = selectedPerson();
  if (!person) {
    return;
  }

  person[key] = value;
  savePeople();
  renderPeopleList();
  renderTemplatePicker();
  renderPreview();
}

function addPerson() {
  const person = emptyPerson();
  person.id = createId();
  state.people.unshift(person);
  state.selectedId = person.id;
  state.filter = "all";
  savePeople();
  syncFilterButtons();
  renderAll();
}

function deletePerson() {
  if (state.people.length === 1) {
    return;
  }

  const person = selectedPerson();
  const confirmed = window.confirm(`Delete ${person.name || "this biodata"}?`);
  if (!confirmed) {
    return;
  }

  state.people = state.people.filter((item) => item.id !== person.id);
  state.selectedId = state.people[0]?.id || "";
  savePeople();
  renderAll();
}

function resetData() {
  const confirmed = window.confirm("Reset all saved biodata to the starter people?");
  if (!confirmed) {
    return;
  }

  state.people = clonePeople(DEFAULT_PEOPLE);
  state.selectedId = state.people[0].id;
  state.filter = "all";
  localStorage.removeItem(STORAGE_KEY);
  syncFilterButtons();
  renderAll();
}

function handlePhotoUpload(event) {
  const [file] = event.target.files;
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    updatePerson("photo", reader.result);
  });
  reader.readAsDataURL(file);
}

function capitalize(value) {
  return value ? `${value[0].toUpperCase()}${value.slice(1)}` : "";
}

function templateName(templateId) {
  return selectedTemplate(templateId).name;
}

function selectedTemplate(templateId) {
  return TEMPLATES.find((template) => template.id === templateId) || TEMPLATES[0];
}

function applyUrlPreviewOptions() {
  const params = new URLSearchParams(window.location.search);
  const templateId = params.get("template");
  const person = selectedPerson();

  if (params.get("capture") === "1") {
    document.body.classList.add("capture-mode");
  }

  if (person && TEMPLATES.some((template) => template.id === templateId)) {
    person.templateId = templateId;
  }
}

function syncFilterButtons() {
  elements.filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.filter);
  });
}

/* ─── PDF Generation ──────────────────────────────────────────────── */

function showPdfOverlay(status, substatus, progress) {
  const overlay = document.getElementById("pdf-overlay");
  const statusEl = document.getElementById("pdf-status");
  const substatusEl = document.getElementById("pdf-substatus");
  const progressEl = document.getElementById("pdf-progress");

  overlay.classList.add("visible");
  overlay.setAttribute("aria-hidden", "false");

  if (status) statusEl.textContent = status;
  if (substatus) substatusEl.textContent = substatus;
  if (typeof progress === "number") {
    progressEl.style.width = `${progress}%`;
  }
}

function hidePdfOverlay() {
  const overlay = document.getElementById("pdf-overlay");
  overlay.classList.remove("visible");
  overlay.setAttribute("aria-hidden", "true");

  // Reset for next use
  const progressEl = document.getElementById("pdf-progress");
  progressEl.style.width = "0%";
}

function sanitizeFilename(name) {
  return (name || "biodata")
    .trim()
    .replace(/[^a-zA-Z0-9\s\-_]/g, "")
    .replace(/\s+/g, "_")
    .toLowerCase();
}

async function generatePDF() {
  const person = selectedPerson();
  if (!person) return;

  const sourcePreview = document.getElementById("biodata-preview");
  if (!sourcePreview) return;

  // Disable button during generation
  elements.downloadPdf.disabled = true;
  elements.downloadPdf.style.opacity = "0.6";

  try {
    // Show overlay
    showPdfOverlay("Preparing biodata…", "Setting up high-resolution capture", 10);

    const SCALE = 3; // 3x for ~288 DPI quality

    // Scroll the preview element into view for best rendering
    sourcePreview.scrollIntoView({ block: "start" });
    await new Promise((resolve) => setTimeout(resolve, 200));

    showPdfOverlay("Rendering biodata…", "Capturing at high resolution", 35);

    // Capture the visible biodata preview directly
    const canvas = await html2canvas(sourcePreview, {
      scale: SCALE,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: false,
      imageTimeout: 15000,
    });

    showPdfOverlay("Creating PDF…", "Building A4 document", 70);

    // Create PDF with jsPDF
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    // A4 in mm
    const pageWidth = 210;
    const pageHeight = 297;

    // Convert canvas to image
    const imgData = canvas.toDataURL("image/jpeg", 0.95);

    // Fill the entire A4 page edge-to-edge
    pdf.addImage(imgData, "JPEG", 0, 0, pageWidth, pageHeight, undefined, "FAST");

    showPdfOverlay("Finalizing…", "Preparing download", 92);

    // Small delay for visual feedback
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Generate filename from person's name
    const filename = `${sanitizeFilename(person.name)}_biodata.pdf`;

    // Save the PDF
    pdf.save(filename);

    showPdfOverlay("Done! ✓", `Saved as ${filename}`, 100);

    // Auto-hide after success
    setTimeout(() => {
      hidePdfOverlay();
    }, 1500);
  } catch (error) {
    console.error("PDF generation failed:", error);
    showPdfOverlay("Generation failed", error.message || "Please try again", 0);
    setTimeout(() => {
      hidePdfOverlay();
    }, 3000);
  } finally {
    elements.downloadPdf.disabled = false;
    elements.downloadPdf.style.opacity = "1";
  }
}

function bindEvents() {
  elements.addPerson.addEventListener("click", addPerson);
  elements.deletePerson.addEventListener("click", deletePerson);
  elements.resetData.addEventListener("click", resetData);
  elements.downloadPdf.addEventListener("click", generatePDF);
  elements.photoUpload.addEventListener("change", handlePhotoUpload);

  elements.peopleList.addEventListener("click", (event) => {
    const item = event.target.closest(".person-item");
    if (!item) {
      return;
    }

    state.selectedId = item.dataset.id;
    renderAll();
  });

  elements.templatePicker.addEventListener("click", (event) => {
    const option = event.target.closest(".template-option");
    if (!option) {
      return;
    }

    updatePerson("templateId", option.dataset.templateId);
  });

  elements.filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      syncFilterButtons();
      renderPeopleList();
    });
  });

  elements.form.addEventListener("input", (event) => {
    const field = event.target;
    if (!field.name) {
      return;
    }

    updatePerson(field.name, field.value);
  });
}

function init() {
  state.people = loadPeople();
  state.selectedId = state.people[0]?.id || "";
  applyUrlPreviewOptions();
  bindEvents();
  renderAll();
}

init();
