<script setup>
defineProps({
  team: {
    type: Object,
    required: true,
  },
});
</script>
<template>
  <footer class="mt-12 bg-white py-4 text-center rounded">
    <h5 class="font-semibold text-lg">
      {{ team.name }} - {{ team.sports }} Member Team
    </h5>
  </footer>
</template>
