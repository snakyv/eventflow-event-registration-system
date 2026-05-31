<script setup>
import { reactive, watch } from "vue";

const props = defineProps({
  initialEvent: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(["save", "cancel"]);

const form = reactive({
  title: "",
  description: "",
  location: "",
  eventDate: "",
  capacity: 20
});

function toDateTimeInputValue(value) {
  const date = value ? new Date(value) : new Date(Date.now() + 24 * 60 * 60 * 1000);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function fillForm(event) {
  form.title = event?.title || "";
  form.description = event?.description || "";
  form.location = event?.location || "";
  form.eventDate = toDateTimeInputValue(event?.eventDate);
  form.capacity = event?.capacity || 20;
}

function submitForm() {
  emit("save", {
    title: form.title,
    description: form.description,
    location: form.location,
    eventDate: new Date(form.eventDate).toISOString(),
    capacity: Number(form.capacity)
  });

  if (!props.initialEvent) {
    fillForm(null);
  }
}

watch(
  () => props.initialEvent,
  (value) => fillForm(value),
  { immediate: true }
);
</script>

<template>
  <form class="form-card" @submit.prevent="submitForm">
    <h2>{{ initialEvent ? "Редагування події" : "Створення події" }}</h2>

    <label>
      Назва події
      <input v-model.trim="form.title" type="text" required />
    </label>

    <label>
      Опис
      <textarea v-model.trim="form.description" rows="5" required></textarea>
    </label>

    <label>
      Місце проведення
      <input v-model.trim="form.location" type="text" required />
    </label>

    <label>
      Дата та час
      <input v-model="form.eventDate" type="datetime-local" required />
    </label>

    <label>
      Кількість місць
      <input v-model.number="form.capacity" type="number" min="1" required />
    </label>

    <div class="form-actions">
      <button class="button button-primary" type="submit">
        {{ initialEvent ? "Зберегти зміни" : "Створити подію" }}
      </button>

      <button
        v-if="initialEvent"
        class="button button-secondary"
        type="button"
        @click="emit('cancel')"
      >
        Скасувати
      </button>
    </div>
  </form>
</template>
