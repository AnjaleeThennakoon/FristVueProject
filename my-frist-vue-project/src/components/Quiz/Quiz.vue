<template>
  <QuizeHeader />

</template>

<script setup>

import QuizHeader from "@/components/Quiz/QuizHeader.vue";
import QuizHeader from "@/components/Quiz/QuizQuestion.vue";
import QuizHeader from "@/components/Quiz/QuizFooter.vue";

defineProps({ quiz: Object})
</script>
