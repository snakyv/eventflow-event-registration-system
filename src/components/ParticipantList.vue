<script setup>
import { computed } from "vue";
import { formatDate } from "@/services/eventUtils";

const props = defineProps({
  participants: {
    type: Array,
    default: () => []
  }
});

const sortedParticipants = computed(() => {
  return [...props.participants].sort((first, second) => {
    return new Date(second.registeredAt).getTime() - new Date(first.registeredAt).getTime();
  });
});
</script>

<template>
  <aside class="participants-card">
    <div class="participants-header">
      <h2>Зареєстровані учасники</h2>
      <span>{{ sortedParticipants.length }}</span>
    </div>

    <p class="small-muted">
      Список автоматично оновлюється кожні 5 секунд.
    </p>

    <div v-if="sortedParticipants.length === 0" class="empty-list">
      Учасників поки що немає.
    </div>

    <ul v-else class="participant-list">
      <li v-for="participant in sortedParticipants" :key="participant.id">
        <strong>{{ participant.fullName }}</strong>
        <span>{{ participant.email }}</span>
        <small>{{ formatDate(participant.registeredAt) }}</small>
      </li>
    </ul>
  </aside>
</template>
