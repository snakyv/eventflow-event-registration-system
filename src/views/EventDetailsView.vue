<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, RouterLink } from "vue-router";
import ParticipantList from "@/components/ParticipantList.vue";
import RegistrationForm from "@/components/RegistrationForm.vue";
import { fetchEventById, fetchParticipants } from "@/api/eventsApi";
import { formatDate } from "@/services/eventUtils";

const route = useRoute();

const event = ref(null);
const participants = ref([]);
const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
let intervalId = null;

async function loadEvent() {
  event.value = await fetchEventById(route.params.id);
}

async function loadParticipants() {
  participants.value = await fetchParticipants(route.params.id);
}

async function loadPage() {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    await Promise.all([loadEvent(), loadParticipants()]);
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
}

async function handleRegistered(payload) {
  successMessage.value = payload.message;
  await Promise.all([loadEvent(), loadParticipants()]);
}

onMounted(async () => {
  await loadPage();

  intervalId = window.setInterval(async () => {
    try {
      await Promise.all([loadEvent(), loadParticipants()]);
    } catch {
      // Автоматичне оновлення не повинно ламати сторінку.
    }
  }, 5000);
});

onBeforeUnmount(() => {
  if (intervalId) {
    window.clearInterval(intervalId);
  }
});
</script>

<template>
  <RouterLink to="/" class="back-link">
    ← Назад до списку подій
  </RouterLink>

  <div v-if="isLoading" class="state-card">
    Завантаження інформації...
  </div>

  <div v-else-if="errorMessage" class="state-card state-error">
    {{ errorMessage }}
  </div>

  <section v-else-if="event" class="details-layout">
    <article class="details-card">
      <span class="badge">Деталі події</span>
      <h1>{{ event.title }}</h1>

      <p class="details-description">
        {{ event.description }}
      </p>

      <div class="details-list">
        <p><strong>Дата:</strong> {{ formatDate(event.eventDate) }}</p>
        <p><strong>Місце:</strong> {{ event.location }}</p>
        <p><strong>Учасники:</strong> {{ event.registeredCount }} / {{ event.capacity }}</p>
        <p><strong>Доступні місця:</strong> {{ event.availableSeats }}</p>
      </div>

      <div v-if="successMessage" class="success-box">
        {{ successMessage }}
      </div>

      <RegistrationForm
        :event="event"
        @registered="handleRegistered"
      />
    </article>

    <ParticipantList :participants="participants" />
  </section>
</template>
