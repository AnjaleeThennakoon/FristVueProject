<script setup>
import { useTeamStore } from '@/stores/TeamStore'
import AddMemberModal from "@/components/Teams/AddMemberModal.vue";

let team = useTeamStore()
</script>

<template>
  <header class="flex justify-between">

    <div>
      <AddMemberModal/>
    </div>

    <div>
      <div class="inline-flex items-center text-3xl relative">

<!--        <img src="@/assets/smile.jpg" alt="" class="mr-2 w-10 h-10 " />-->
        <div
          class=" bg-green-400 w-5 h-5 text-xs text-white rounded-full flex justify-center items-center absolute -right-4 -top-2"
        >
          {{ team.name }} Team
          {{ team.members.length }}
        </div>

      </div>
    </div>

  </header>
</template>
