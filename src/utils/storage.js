export function loadEvents() {
  const events = localStorage.getItem("events");
  return events ? JSON.parse(events) : [];
}

export function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}
