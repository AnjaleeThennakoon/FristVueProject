<script setup>
import {onMounted} from "vue";
import { useTeamStore } from "@/stores/TeamStore.js";
import TeamMember from "@/components/Teams/TeamMember.vue";
import TeamHeader from "@/components/Teams/TeamHeader.vue";
import TeamFooter from "@/components/Teams/TeamFooter.vue";

const team = useTeamStore();

onMounted(() => team.fill());

</script>

<template>
  <TeamHeader :team="team" />

  <div class="team-content">
    <table class="team-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <TeamMember
          v-for="member in team.members"
          :key="member.email"
          :name="member.name"
          :email="member.email"
          :status="member.status"></TeamMember>
      </tbody>
    </table>

    <p class="team-notice" v-show="team.sportsRemaining <= 0">
      There are no remaining team spots. Upgrade to add more.
    </p>

    <TeamFooter :team="team" />

  </div>
</template>

<style scoped>
.team-content {
  width: min(725px, 100%);
  margin: 0 auto;
}

.team-table {
  width: 100%;
  border: 1px solid #d1d5db;
  border-collapse: collapse;
}

.team-table th {
  padding: 12px 24px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #2c3e50;
  text-align: left;
}

.team-notice {
  margin-top: 12px;
  color: #4b5563;
  font-style: italic;
  text-align: right;
}
</style>
