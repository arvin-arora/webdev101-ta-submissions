let allProjects = [],
  activeProject = null,
  ticketId = 1,
  editing = null;
const $ = (s) => document.querySelector(s);
const list = $(".projects"),
  form = $(".ticket-input-form"),
  modal = $(".create-ticket-modal");
const search = $("#search"),
  filter = $("#filter"),
  openButton = $(".open-modal-btn");
const storageKey = "task-management-workspace";
function save() {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ projects: allProjects, nextId: ticketId }),
    );
  } catch {
    $("#summary").textContent = "Storage is unavailable in this browser.";
  }
}
function restore() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!data || !Array.isArray(data.projects)) return;
    allProjects = data.projects.map((p) => ({
      name: p.name,
      tickets: Array.isArray(p.tickets) ? p.tickets : [],
    }));
    const max = Math.max(
      0,
      ...allProjects.flatMap((p) => p.tickets.map((t) => Number(t.id) || 0)),
    );
    ticketId = Math.max(max + 1, Number(data.nextId) || 1);
  } catch {
    /* Start with an empty workspace. */
  }
}
function projectError(name, exclude = null) {
  if (name.length < 3 || name.length > 30)
    return "Project name must contain 3–30 characters.";
  if (
    allProjects.some(
      (p) => p !== exclude && p.name.toLowerCase() === name.toLowerCase(),
    )
  )
    return "A project with this name already exists.";
  return "";
}
function resetFilters() {
  search.value = "";
  filter.value = "all";
}
function selectProject(project) {
  activeProject = project;
  resetFilters();
  render();
}
function renderProjects() {
  list.replaceChildren();
  allProjects.forEach((project) => {
    const li = document.createElement("li"),
      btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = project.name;
    btn.setAttribute("aria-pressed", project === activeProject);
    if (project === activeProject) li.className = "active-project";
    btn.onclick = () => selectProject(project);
    li.append(btn);
    list.append(li);
  });
}
function renderTickets() {
  const container = $(".tickets"),
    empty = $(".empty-state");
  container.replaceChildren();
  const tickets = activeProject?.tickets || [],
    query = search.value.trim().toLowerCase();
  const visible = tickets.filter(
    (t) =>
      (filter.value === "all" || t.priority === filter.value) &&
      (t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)),
  );
  $(".ticket-count").textContent = activeProject
    ? "Showing " + visible.length + " of " + tickets.length + " tickets"
    : "No active project";
  $("#summary").textContent = activeProject
    ? tickets.filter((t) => t.completed).length +
      " of " +
      tickets.length +
      " tickets completed"
    : "";
  empty.hidden = visible.length > 0;
  empty.textContent = !activeProject
    ? "Create or select a project to view its tickets."
    : tickets.length === 0
      ? "No tickets in this project. Create your first ticket!"
      : query
        ? "No matching tickets found."
        : "No tickets match this priority.";
  visible.forEach((ticket) => container.append(createTicketNode(ticket)));
}
// Build a card using the existing ticket layout.
function createTicketNode(t) {
  const card = document.createElement("div");
  card.className =
    "ticket-card priority-" + t.priority + (t.completed ? " completed" : "");
  card.innerHTML =
    '<div class="ticket-header"><span class="ticket-id"></span><span class="ticket-priority"></span></div><h3 class="ticket-title"></h3><p class="ticket-description"></p><p class="status"></p><div class="ticket-actions"></div>';
  card.querySelector(".ticket-id").textContent = "Ticket #" + t.id;
  card.querySelector(".ticket-priority").textContent = t.priority;
  card.querySelector(".ticket-title").textContent = t.title;
  card.querySelector(".ticket-description").textContent = t.description;
  card.querySelector(".status").textContent = t.completed
    ? "Completed"
    : "Pending";
  const actions = card.querySelector(".ticket-actions");
  function action(label, cls, fn) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.textContent = label;
    b.onclick = fn;
    actions.append(b);
  }
  action(
    t.completed ? "Mark pending" : "Mark completed",
    "secondary-btn",
    () => {
      t.completed = !t.completed;
      save();
      renderTickets();
    },
  );
  action("Edit", "edit-ticket-btn secondary-btn", () => editTicket(t.id));
  action("Delete", "delete-ticket-btn", () => deleteTicket(t.id));
  return card;
}
function editTicket(id) {
  const ticket = activeProject?.tickets.find((t) => t.id === id);
  if (ticket) openModal(ticket);
}
function deleteTicket(id) {
  if (!activeProject || !confirm("Delete this ticket?")) return;
  activeProject.tickets = activeProject.tickets.filter((t) => t.id !== id);
  save();
  renderTickets();
}
function createTicket(ticketData) {
  if (!activeProject) return;
  activeProject.tickets.push({
    id: ticketId++,
    ...ticketData,
    completed: false,
  });
}
function render() {
  renderProjects();
  $(".active-project-name").textContent = activeProject
    ? activeProject.name
    : "Select a project";
  [openButton, search, filter, $("#rename"), $("#delete-project")].forEach(
    (el) => (el.disabled = !activeProject),
  );
  renderTickets();
}
function createProject() {
  const input = $(".project-name"),
    name = input.value.trim(),
    error = projectError(name);
  $("#project-error").textContent = error;
  if (error) return;
  const project = { name, tickets: [] };
  allProjects.push(project);
  input.value = "";
  save();
  selectProject(project);
}
$(".create-project").onclick = createProject;
$(".project-name").addEventListener("keydown", (e) => {
  if (e.key === "Enter") createProject();
});
function openModal(ticket = null) {
  if (!activeProject) return;
  editing = ticket;
  form.reset();
  $("#ticket-error").textContent = "";
  $("#modal-heading").textContent = ticket ? "Edit ticket" : "Create ticket";
  $(".create-ticket").textContent = ticket ? "Save changes" : "Create ticket";
  if (ticket) {
    $("#title").value = ticket.title;
    $("#description").value = ticket.description;
    form.querySelector(
      '[name=priority][value="' + ticket.priority + '"]',
    ).checked = true;
  }
  modal.classList.remove("close-modal");
  $("#title").focus();
}
function closeModal() {
  modal.classList.add("close-modal");
  editing = null;
  form.reset();
  $("#ticket-error").textContent = "";
  $("#modal-heading").textContent = "Create ticket";
  $(".create-ticket").textContent = "Create ticket";
  openButton.focus();
}
openButton.onclick = () => openModal();
$(".close-modal-btn").onclick = closeModal;
$("#cancel").onclick = closeModal;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("close-modal"))
    closeModal();
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!activeProject) return;
  const title = $("#title").value.trim(),
    description = $("#description").value.trim();
  const priority = new FormData(form).get("priority");
  const errors = [];
  if (title.length < 3 || title.length > 60)
    errors.push("Title must contain 3–60 characters.");
  if (description.length < 5 || description.length > 300)
    errors.push("Description must contain 5–300 characters.");
  if (!["high", "medium", "low"].includes(priority))
    errors.push("Choose a valid priority.");
  $("#ticket-error").textContent = errors.join(" ");
  if (errors.length) return;
  if (editing) Object.assign(editing, { title, description, priority });
  else createTicket({ title, description, priority });
  save();
  renderTickets();
  closeModal();
});
search.oninput = renderTickets;
filter.onchange = renderTickets;
$("#rename").onclick = () => {
  if (!activeProject) return;
  const value = prompt("Enter a new project name", activeProject.name);
  if (value === null) return;
  const name = value.trim(),
    error = projectError(name, activeProject);
  if (error) {
    alert(error);
    return;
  }
  activeProject.name = name;
  save();
  render();
};
$("#delete-project").onclick = () => {
  if (
    !activeProject ||
    !confirm("Delete this project? All tickets inside it will also be deleted.")
  )
    return;
  allProjects = allProjects.filter((p) => p !== activeProject);
  activeProject = null;
  resetFilters();
  save();
  render();
};
restore();
render();
