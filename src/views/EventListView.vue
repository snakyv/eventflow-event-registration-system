<script setup>
import { computed, onMounted, ref } from "vue";
import EventCard from "@/components/EventCard.vue";
import { fetchEvents } from "@/api/eventsApi";
import { sortEventsByDate } from "@/services/eventUtils";

const events = ref([]);
const isLoading = ref(false);
const errorMessage = ref("");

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

onMounted(loadEvents);
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">Варіант 6</p>
      <h1>Вебсистема управління подіями та реєстрацією учасників</h1>
      <p>
        SPA-застосунок дозволяє створювати події, переглядати деталі,
        реєструвати учасників і автоматично контролювати кількість доступних місць.
      </p>
    </div>

    <button class="button button-light" type="button" @click="loadEvents">
      Оновити список
    </button>
  </section>

  <section class="toolbar">
    <div>
      <h2>Найближчі події</h2>
      <p>Події автоматично відсортовані за датою проведення.</p>
    </div>
  </section>

  <div v-if="isLoading" class="state-card">
    Завантаження подій...
  </div>

  <div v-else-if="errorMessage" class="state-card state-error">
    {{ errorMessage }}
  </div>

  <div v-else-if="sortedEvents.length === 0" class="state-card">
    Поки що немає створених подій. Додайте першу подію в розділі адміністрування.
  </div>

  <div v-else class="event-grid">
    <EventCard
      v-for="event in sortedEvents"
      :key="event.id"
      :event="event"
    />
  </div>
</template>
