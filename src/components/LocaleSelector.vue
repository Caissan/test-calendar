<template>
  <select :value="modelValue" @change="setLocale">
    <option value="ru">Русский</option>
    <option value="en">English</option>
  </select>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: "ru"
  }
});

const emit = defineEmits(["update:modelValue"]);

const setLocale = (event) => {
  emit("update:modelValue", event.target.value);
};
</script>