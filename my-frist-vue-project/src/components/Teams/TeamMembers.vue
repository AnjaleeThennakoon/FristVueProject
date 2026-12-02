<script setup>
import team from "@/team.json";
import TeamMember from "@/components/Teams/TeamMember.vue";
import {useTeamStore} from "@/stores/TeamStore"

let them = useTeamStore();
</script>


<template>
  <table class="team-table">
    <thead>
    <tr class="bg-white">
      <th class="text-left px-6 py-3 border border-gray-300">Name</th>
      <th class="text-left px-6 py-3 border border-gray-300">Email</th>
      <th class="text-left px-6 py-3 border border-gray-300">Status</th>
    </tr>
    </thead>

    <tbody class="bg-white">
    <TeamMember
      v-for="member in team.members"
      :name = "member.name"
      :email = "member.email"
      :status = "member.status"
    ></TeamMember>

    </tbody>
  </table>

  <p class="text-right text-gray-600 italic" v-show="!team.sportsRemaining">
    There are no remaining team spots. Upgrade to add more.
  </p>

</template>
