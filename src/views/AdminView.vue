<script setup>
import { computed, onMounted, ref } from "vue";
import EventForm from "@/components/EventForm.vue";
import {
  createEvent,
  deleteEvent,
  fetchEvents,
  updateEvent
} from "@/api/eventsApi";
import { formatDate, sortEventsByDate } from "@/services/eventUtils";

const events = ref([]);
const editingEvent = ref(null);
const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

const sortedEvents = computed(() => sortEventsByDate(events.value));

async function loadEvents() {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    events.value = await fetchEvents();
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
}

async function saveEvent(payload) {
  errorMessage.value = "";
  successMessage.value = "";

  try {
    if (editingEvent.value) {
      await updateEvent(editingEvent.value.id, payload);
      successMessage.value = "Подію успішно оновлено.";
    } else {
      await createEvent(payload);
      successMessage.value = "Подію успішно створено.";
    }

    editingEvent.value = null;
    await loadEvents();
  } catch (error) {
    errorMessage.value = error.message;
  }
}

async function removeEvent(event) {
  const confirmed = window.confirm(`Видалити подію "${event.title}"?`);

  if (!confirmed) {
    return;
  }

  errorMessage.value = "";
  successMessage.value = "";

  try {
    await deleteEvent(event.id);
    successMessage.value = "Подію видалено.";
    await loadEvents();
  } catch (error) {
    errorMessage.value = error.message;
  }
}

onMounted(loadEvents);
</script>

<template>
  <section class="admin-layout">
    <div>
      <p class="eyebrow">Адміністрування</p>
      <h1>Керування подіями</h1>
      <p class="page-note">
        Тут можна створювати події, редагувати інформацію та видаляти застарілі записи.
      </p>

      <EventForm
        :initial-event="editingEvent"
        @save="saveEvent"
        @cancel="editingEvent = null"
      />
    </div>

    <div class="admin-list">
      <div class="admin-list-header">
        <h2>Створені події</h2>
        <button class="button button-secondary" type="button" @click="loadEvents">
          Оновити
        </button>
      </div>

      <div v-if="successMessage" class="success-box">
        {{ successMessage }}
      </div>

      <div v-if="errorMessage" class="form-error">
        {{ errorMessage }}
      </div>

      <div v-if="isLoading" class="state-card">
        Завантаження...
      </div>

      <div v-else-if="sortedEvents.length === 0" class="state-card">
        Подій ще немає.
      </div>

      <div v-else class="admin-event-list">
        <article v-for="event in sortedEvents" :key="event.id" class="admin-event">
          <div>
            <h3>{{ event.title }}</h3>
            <p>{{ formatDate(event.eventDate) }}</p>
            <p>{{ event.location }}</p>
            <small>
              Учасники: {{ event.registeredCount || 0 }} / {{ event.capacity }}
            </small>
          </div>

          <div class="admin-actions">
            <button class="button button-secondary" type="button" @click="editingEvent = event">
              Редагувати
            </button>
            <button class="button button-danger" type="button" @click="removeEvent(event)">
              Видалити
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
