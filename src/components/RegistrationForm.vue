<script setup>
import { reactive, ref } from "vue";
import { registerParticipant } from "@/api/eventsApi";
import { canRegister } from "@/services/eventUtils";

const props = defineProps({
  event: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["registered"]);

const form = reactive({
  fullName: "",
  email: "",
  phone: ""
});

const isSubmitting = ref(false);
const errorMessage = ref("");

async function submitForm() {
  errorMessage.value = "";

  if (!canRegister(props.event)) {
    errorMessage.value = "Реєстрація неможлива, оскільки доступних місць більше немає.";
    return;
  }

  isSubmitting.value = true;

  try {
    const result = await registerParticipant(props.event.id, {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone
    });

    form.fullName = "";
    form.email = "";
    form.phone = "";

    emit("registered", result);
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <form class="form-card" @submit.prevent="submitForm">
    <h2>Онлайн-реєстрація</h2>

    <label>
      ПІБ учасника
      <input
        v-model.trim="form.fullName"
        type="text"
        placeholder="Наприклад: Анна Іваненко"
        required
      />
    </label>

    <label>
      Email
      <input
        v-model.trim="form.email"
        type="email"
        placeholder="example@email.com"
        required
      />
    </label>

    <label>
      Телефон
      <input
        v-model.trim="form.phone"
        type="tel"
        placeholder="+380..."
      />
    </label>

    <div v-if="errorMessage" class="form-error">
      {{ errorMessage }}
    </div>

    <button
      class="button button-primary full-width"
      type="submit"
      :disabled="isSubmitting || !canRegister(event)"
    >
      {{ isSubmitting ? "Реєстрація..." : "Зареєструватися" }}
    </button>
  </form>
</template>
