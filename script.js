let queues = {
  Banking: [],
  Medical: [],
  Passport: []
};

let number = 1;

const nameInput = document.getElementById("nameInput");
const serviceSelect = document.getElementById("serviceSelect");
const serveService = document.getElementById("serveService");
const addBtn = document.getElementById("addBtn");
const serveBtn = document.getElementById("serveBtn");
const queueList = document.getElementById("queueList");
const current = document.getElementById("current");
const message = document.getElementById("message");

// Join Queue
addBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const service = serviceSelect.value;

  if (name === "" || service === "") {
    message.textContent = "Please enter name and select a service!";
    return;
  }

  queues[service].push({
    name: name,
    number: number++
  });

  message.textContent = name + " added to " + service + " queue";
  nameInput.value = "";
  serviceSelect.value = "";
  updateQueueList();
});

// Serve Next (FIFO)
serveBtn.addEventListener("click", function () {
  const service = serveService.value;

  if (service === "") {
    current.textContent = "Please select service first.";
    return;
  }

  if (queues[service].length === 0) {
    current.textContent = "No one in " + service + " queue.";
    return;
  }

  const person = queues[service].shift();
  current.textContent =
    person.name + " | " + service + " | No: " + person.number;

  updateQueueList();
});

// Update Queue Display
function updateQueueList() {
  queueList.innerHTML = "";

  for (let service in queues) {
    queues[service].forEach(function (person) {
      const li = document.createElement("li");
      li.textContent =
        person.number + " - " + person.name + " (" + service + ")";
      queueList.appendChild(li);
    });
  }
}