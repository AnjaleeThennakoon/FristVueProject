<template>
  <tr class="bg-white">
    <td class="team-member-cell px-6 py-4 text-xl font-medium">
      <div class="flex items-center gap-x-4">
        <img
          :src="'https://i.pravatar.cc/512?u=' + email"
          alt="Profile"
          class="profile-avatar"
        />
        <span>{{ name }}</span>
      </div>
    </td>
    <td class="team-member-cell px-6 py-4 text-gray-500">{{ email }}</td>
    <td class="team-member-cell px-6 py-4">
      <button class="text-green-500 text-xl">{{ status }}</button>
    </td>
  </tr>
</template>

<script setup>
defineProps({
  name: String,
  email: String,
  status: String,
})
</script>

<style scoped>
.profile-avatar {
  width: 32px;
  height: 32px;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  object-fit: cover;
}

.team-member-cell {
  border: 1px solid #d1d5db;
}
</style>
