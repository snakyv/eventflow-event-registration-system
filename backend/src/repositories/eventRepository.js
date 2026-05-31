export function createEventRepository(db) {
  return {
    async findAllSorted() {
      return db.all(`
        SELECT
          e.id,
          e.title,
          e.description,
          e.location,
          e.eventDate,
          e.capacity,
          e.createdAt,
          e.updatedAt,
          COUNT(p.id) AS registeredCount,
          e.capacity - COUNT(p.id) AS availableSeats
        FROM events e
        LEFT JOIN participants p ON p.eventId = e.id
        GROUP BY e.id
        ORDER BY datetime(e.eventDate) ASC;
      `);
    },

    async findById(id) {
      return db.get(
        `
        SELECT
          e.id,
          e.title,
          e.description,
          e.location,
          e.eventDate,
          e.capacity,
          e.createdAt,
          e.updatedAt,
          COUNT(p.id) AS registeredCount,
          e.capacity - COUNT(p.id) AS availableSeats
        FROM events e
        LEFT JOIN participants p ON p.eventId = e.id
        WHERE e.id = ?
        GROUP BY e.id;
        `,
        id
      );
    },

    async create(eventData) {
      const result = await db.run(
        `
        INSERT INTO events (title, description, location, eventDate, capacity)
        VALUES (?, ?, ?, ?, ?);
        `,
        eventData.title,
        eventData.description,
        eventData.location,
        eventData.eventDate,
        eventData.capacity
      );

      return this.findById(result.lastID);
    },

    async update(id, eventData) {
      const existingEvent = await this.findById(id);

      if (!existingEvent) {
        return null;
      }

      await db.run(
        `
        UPDATE events
        SET title = ?, description = ?, location = ?, eventDate = ?, capacity = ?
        WHERE id = ?;
        `,
        eventData.title,
        eventData.description,
        eventData.location,
        eventData.eventDate,
        eventData.capacity,
        id
      );

      return this.findById(id);
    },

    async remove(id) {
      const result = await db.run("DELETE FROM events WHERE id = ?;", id);
      return result.changes > 0;
    },

    async countParticipants(eventId) {
      const row = await db.get(
        "SELECT COUNT(*) AS total FROM participants WHERE eventId = ?;",
        eventId
      );

      return row.total;
    },

    async findParticipants(eventId) {
      return db.all(
        `
        SELECT id, eventId, fullName, email, phone, registeredAt
        FROM participants
        WHERE eventId = ?
        ORDER BY datetime(registeredAt) DESC;
        `,
        eventId
      );
    },

    async findParticipantByEmail(eventId, email) {
      return db.get(
        `
        SELECT id, eventId, fullName, email, phone, registeredAt
        FROM participants
        WHERE eventId = ? AND lower(email) = lower(?);
        `,
        eventId,
        email
      );
    },

    async insertParticipant(eventId, participantData) {
      const result = await db.run(
        `
        INSERT INTO participants (eventId, fullName, email, phone)
        VALUES (?, ?, ?, ?);
        `,
        eventId,
        participantData.fullName,
        participantData.email,
        participantData.phone || null
      );

      return db.get(
        `
        SELECT id, eventId, fullName, email, phone, registeredAt
        FROM participants
        WHERE id = ?;
        `,
        result.lastID
      );
    }
  };
}
