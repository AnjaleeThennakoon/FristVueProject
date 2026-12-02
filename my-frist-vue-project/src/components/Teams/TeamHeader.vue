<script setup>
const emit = defineEmits(['add-member']);
defineProps({
  team: {
    type: Object,
    required: true,
  },

});
function handleAdd() {
  emit('add-member');
}
</script>
<template>
  <header class="flex justify-between mb-6">
    <div>
      <button
        class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
        :disabled="!team.sportsRemaining"
        @click="handleAdd"
      >
        Add Member ({{ team.sportsRemaining }} Spots Left)
      </button>
    </div>

    <div class="inline-flex items-center text-3xl relative">
      {{ team.name }}

      <div
        class="bg-green-400 w-5 h-5 text-xs text-white rounded-full flex justify-center items-center absolute -right-4 -top-2"
      >
        {{ team.sports }}
      </div>
    </div>
  </header>
</template>
