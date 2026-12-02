<script setup>
import Modal from "@/components/Modal.vue";
import { ref } from "vue";
import { useTeamStore } from "@/stores/TeamStore";

let showModal = ref(false);
let loaded = ref(false);

setTimeout(() => {
  loaded.value = true;
}, 2000);
  let team = useTeamStore();

</script>

<template>
  <button
    class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
    :disabled="!team.spotsRemaining"
    @click="showModal = true"
  >Add Member ({{ team.spotsRemaining }} Spots Left)
  </button>

  <Teleport v-if="loaded" to="#hello">
    <Modal :show="showModal" @close="showModal = false">
      <template #default>
        <p>Need to add a new member to your team?</p>

        <form class="mt-6">
          <div class="flex gap-2">
            <input
              type="email"
              placeholder="Email Address..."
              class="flex-1 border rounded px-3 py-2"
              v-model="email"
            />

            <button
              class="bg-green-500 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        </form>
      </template>
    </Modal>
  </Teleport>
</template>
