export function sortEventsByDate(events) {
  return [...events].sort((first, second) => {
    return new Date(first.eventDate).getTime() - new Date(second.eventDate).getTime();
  });
}

export function calculateAvailableSeats(event) {
  const capacity = Number(event.capacity || 0);
  const registeredCount = Number(event.registeredCount || 0);

  return Math.max(capacity - registeredCount, 0);
}

export function canRegister(event) {
  return calculateAvailableSeats(event) > 0;
}

export function formatDate(value) {
  if (!value) {
    return "Дата не вказана";
  }

  return new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function buildLocalSuccessMessage(fullName, eventTitle) {
  return `Дякуємо, ${fullName}! Ви успішно зареєстровані на подію «${eventTitle}».`;
}
