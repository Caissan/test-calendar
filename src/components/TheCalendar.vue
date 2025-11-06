<template>
  <div class="flex flex-col items-center justify-center gap-4 p-4">
    <div class="flex flex-row items-center justify-between gap-4 w-full">
        <button @click="prevMonth">◄</button>
        <div>{{ date.format("MMM") }} {{ date.format("YYYY") }}</div>
        <button @click="nextMonth">►</button>
    </div>
    <div class="grid grid-cols-7 grid-rows-7 gap-1">
      <div v-for="day in wd" :key="day" class="text-center">
        {{ day }}
      </div>
      <template v-for="(item, index) in cd" :key="index">
        <div v-if="item === null" class="text-center"></div>
        <button v-else class="text-center" @click="selectDay(item)">
          {{ item }}
        </button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import "dayjs/locale/en";
import weekday from "dayjs/plugin/weekday";
import localeData from "dayjs/plugin/localeData";

dayjs.extend(weekday);
dayjs.extend(localeData);

const props = defineProps({
  date: {
    type: String,
    default: dayjs().format("YYYY-MM-DD")
  },
  locale: {
    type: String,
    default: "ru"
  }
});

const emit = defineEmits(["update:date", "select:date"]);

const date = computed(() => {
  dayjs.locale(props.locale);
  return props.date ? dayjs(props.date) : dayjs();
});

// Дни недели
const wd = computed(() => {
  dayjs.locale(props.locale);
  const wdArray = dayjs.localeData().weekdaysMin();
  const fdw = dayjs.localeData().firstDayOfWeek(); // Первый день недели
  
  return [
    ...wdArray.slice(fdw), 
    ...wdArray.slice(0, fdw)
  ];
});

// Дни месяца
const cd = computed(() => {
  dayjs.locale(props.locale);
  const fdm = date.value.startOf("month"); // Первый день месяца
  const fdw = fdm.weekday(); // Первый день недели
  
  const days = [];
  for (let i = 0; i < fdw; i++) days.push(null);
  for (let i = 1; i <= date.value.daysInMonth(); i++) days.push(i);
  return days;
});

const prevMonth = () => {
  emit("update:date", dayjs(date.value).subtract(1, "month").format("YYYY-MM-DD"));
};

const nextMonth = () => {
  emit("update:date", dayjs(date.value).add(1, "month").format("YYYY-MM-DD"));
};

const selectDay = (day) => {
  emit("update:date", dayjs(date.value).set("date", day).format("YYYY-MM-DD"));
  emit("select:date");
};
</script>

<style scoped lang="scss">
button {
  @apply hover:bg-gray-100 px-2 py-1 rounded-sm;
}
</style>