<script setup>
import QuizHeader from "@/components/Quiz/QuizHeader.vue";
import QuizFooter from "@/components/Quiz/QuizFooter.vue";
import QuizQuestion from "@/components/Quiz/QuizQuestion.vue";

let props = defineProps({ quiz: Object });
</script>

<template>
  <div>
    <QuizHeader :quiz="props.quiz"></QuizHeader>
    <QuizQuestion :quiz="props.quiz"></QuizQuestion>
    <QuizFooter :quiz="props.quiz"></QuizFooter>
  </div>
</template>
