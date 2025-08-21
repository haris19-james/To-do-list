let tasks = [
  { name: "Belajar Bahasa Inggris", status: "To Do", deadline: "2025-08-22" },
  { name: "Ngoding To-Do List", status: "In Progress", deadline: "2025-08-25" },
  { name: "Baca Buku IT", status: "Complete", deadline: "2025-08-20" }
];

function renderTasks() {
  const tbody = document.querySelector("#taskTable tbody");
  tbody.innerHTML = "";

  tasks.forEach(task => {
    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = task.name;

    const tdStatus = document.createElement("td");
    tdStatus.textContent = task.status;

    const tdDeadline = document.createElement("td");
    tdDeadline.textContent = task.deadline;

    tr.appendChild(tdName);
    tr.appendChild(tdStatus);
    tr.appendChild(tdDeadline);
    tbody.appendChild(tr);
  });

  updateCharts();
}

function updateCharts() {
  const todoCount = tasks.filter(t => t.status === "To Do").length;
  const progressCount = tasks.filter(t => t.status === "In Progress").length;
  const completeCount = tasks.filter(t => t.status === "Complete").length;

  createChart("todoChart", todoCount, "gray");
  createChart("progressChart", progressCount, "blue");
  createChart("completeChart", completeCount, "green");
}

function createChart(id, value, color) {
  new Chart(document.getElementById(id), {
    type: "doughnut",
    data: {
      labels: ["Tasks"],
      datasets: [{
        data: [value],
        backgroundColor: [color],
      }]
    },
    options: {
      plugins: { legend: { display: false } },
    }
  });
}

// Tambah task manual
function addTask() {
  const name = prompt("Nama Task:");
  const deadline = prompt("Deadline (YYYY-MM-DD):");
  tasks.push({ name, status: "To Do", deadline });
  renderTasks();
}

function addMeeting() {
  tasks.push({ name: "Meeting", status: "To Do", deadline: "2025-08-23" });
  renderTasks();
}

function addEmergency() {
  tasks.push({ name: "Emergency Task", status: "In Progress", deadline: "2025-08-21" });
  renderTasks();
}

renderTasks();
