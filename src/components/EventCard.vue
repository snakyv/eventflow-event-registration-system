<script setup>
import { computed } from "vue";
import { calculateAvailableSeats, canRegister, formatDate } from "@/services/eventUtils";

const props = defineProps({
  event: {
    type: Object,
    required: true
  }
});

const availableSeats = computed(() => calculateAvailableSeats(props.event));
const registrationAvailable = computed(() => canRegister(props.event));
</script>

<template>
  <article class="event-card">
    <div class="event-card-top">
      <span class="badge" :class="{ 'badge-danger': !registrationAvailable }">
        {{ registrationAvailable ? "Реєстрація відкрита" : "Місць немає" }}
      </span>

      <span class="date-chip">
        {{ formatDate(event.eventDate) }}
      </span>
    </div>

    <h3>{{ event.title }}</h3>

    <p class="event-description">
      {{ event.description }}
    </p>

    <div class="event-meta">
      <span>📍 {{ event.location }}</span>
      <span>👥 {{ event.registeredCount || 0 }} / {{ event.capacity }}</span>
      <span>✅ Доступно місць: {{ availableSeats }}</span>
    </div>

    <RouterLink class="button button-primary full-width" :to="`/events/${event.id}`">
      Переглянути деталі
    </RouterLink>
  </article>
</template>
