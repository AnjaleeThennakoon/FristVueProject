<script setup>
defineProps({ quiz: Object });
</script>

<template>
  <div>
    <h5> {{ quiz.name }}</h5>
    <ul>
      <li><a href="#">Get a question</a></li>
    </ul>
  </div>
</template>
