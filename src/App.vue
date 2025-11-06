<template>
  <div class="flex flex-col items-center justify-center gap-4 w-screen h-screen">
    <LocaleSelector v-model="locale" />
    <TheCalendar v-model:date="date" :locale="locale" @select:date="selectDate" />
    <div class="text-center" v-if="selectedDate">Выбрана дата: {{ selectedDate }}</div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import TheCalendar from "./components/TheCalendar.vue";
import LocaleSelector from "./components/LocaleSelector.vue";

const locale = ref("ru");
const date = ref("");
const selectedDate = ref("");

const selectDate = () => {
  selectedDate.value = date.value;
};
</script>

