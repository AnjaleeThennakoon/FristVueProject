<script setup>
</script>
<template>
  <div>
    <h5> {{ quize.name }}</h5>

    <ul>
      <li><a href="#">Get a Job</a></li>
      <li><a href="#">Contact us</a></li>
    </ul>
  </div>
</template>

<script setup>
defineProps({quiz: object});
</script>
