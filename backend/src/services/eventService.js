const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createHttpError(statusCode, message, details = []) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.details = details;
  return error;
}

export function validateEventPayload(payload = {}) {
  const errors = [];

  const title = String(payload.title || "").trim();
  const description = String(payload.description || "").trim();
  const location = String(payload.location || "").trim();
  const eventDate = String(payload.eventDate || "").trim();
  const capacity = Number(payload.capacity);

  const parsedDate = Date.parse(eventDate);
  const hasValidDate = eventDate.length > 0 && !Number.isNaN(parsedDate);

  if (title.length < 3) {
    errors.push("Назва події повинна містити щонайменше 3 символи.");
  }

  if (description.length < 10) {
    errors.push("Опис події повинен містити щонайменше 10 символів.");
  }

  if (location.length < 2) {
    errors.push("Місце проведення є обов'язковим.");
  }

  if (!hasValidDate) {
    errors.push("Дата події має бути коректною.");
  }

  if (!Number.isInteger(capacity) || capacity < 1) {
    errors.push("Кількість місць повинна бути цілим числом більше 0.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    value: {
      title,
      description,
      location,
      eventDate: hasValidDate ? new Date(parsedDate).toISOString() : "",
      capacity: Number.isInteger(capacity) ? capacity : 0
    }
  };
}

export function validateParticipantPayload(payload = {}) {
  const errors = [];

  const fullName = String(payload.fullName || "").trim();
  const email = String(payload.email || "").trim().toLowerCase();
  const phone = String(payload.phone || "").trim();

  if (fullName.length < 3) {
    errors.push("ПІБ учасника повинно містити щонайменше 3 символи.");
  }

  if (!EMAIL_REGEXP.test(email)) {
    errors.push("Email має бути коректним.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    value: {
      fullName,
      email,
      phone
    }
  };
}

export function calculateAvailableSeats(event = {}) {
  const capacity = Number(event.capacity || 0);
  const registeredCount = Number(event.registeredCount || 0);

  return Math.max(capacity - registeredCount, 0);
}

export function canRegister(event = {}) {
  return calculateAvailableSeats(event) > 0;
}

export function sortEventsByDate(events = []) {
  return [...events].sort((first, second) => {
    return new Date(first.eventDate).getTime() - new Date(second.eventDate).getTime();
  });
}

export function buildRegistrationMessage(participant, event) {
  const date = new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(event.eventDate));

  return `Дякуємо, ${participant.fullName}! Ви успішно зареєстровані на подію «${event.title}». Дата проведення: ${date}.`;
}

export async function registerParticipant(db, repository, eventId, payload) {
  const validation = validateParticipantPayload(payload);

  if (!validation.isValid) {
    throw createHttpError(400, "Дані учасника заповнено некоректно.", validation.errors);
  }

  await db.exec("BEGIN IMMEDIATE TRANSACTION;");

  try {
    const event = await repository.findById(eventId);

    if (!event) {
      throw createHttpError(404, "Подію не знайдено.");
    }

    const duplicate = await repository.findParticipantByEmail(
      eventId,
      validation.value.email
    );

    if (duplicate) {
      throw createHttpError(409, "Учасник із таким email вже зареєстрований на цю подію.");
    }

    const registeredCount = await repository.countParticipants(eventId);

    if (registeredCount >= event.capacity) {
      throw createHttpError(409, "Реєстрацію закрито, оскільки всі місця вже зайняті.");
    }

    const participant = await repository.insertParticipant(eventId, validation.value);
    const updatedEvent = await repository.findById(eventId);

    await db.exec("COMMIT;");

    return {
      participant,
      event: updatedEvent,
      message: buildRegistrationMessage(participant, event)
    };
  } catch (error) {
    await db.exec("ROLLBACK;");
    throw error;
  }
}
