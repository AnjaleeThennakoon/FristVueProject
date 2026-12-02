<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <tr>
    <td class="team-member-cell">
      <div class="member-name">
        <img :src="`https://i.pravatar.cc/64?u=${email}`" alt="" class="profile-avatar" />
        <span>{{ name }}</span>
      </div>
    </td>
    <td class="team-member-cell">{{ email }}</td>
    <td class="team-member-cell">{{ status }}</td>
  </tr>
</template>

<style scoped>
.team-member-cell {
  padding: 1rem 1.5rem;
  border: 1px solid #d1d5db;
}

.member-name {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.profile-avatar {
  width: 32px;
  height: 32px;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  object-fit: cover;
}
</style>
