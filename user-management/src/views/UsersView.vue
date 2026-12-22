<script setup>
import { useUsers } from '@/composables/useUsers'

const { users, loading, error, fetchAllUsers } = useUsers()

</script>

<template>
  <div class="users-page">
    <div class="toolbar">
      <h2>All users</h2>
      <button @click="fetchAllUsers" :disabled="loading">
        {{ loading ? 'Loading...' : 'All' }}
      </button>
      <button @click="addUser">Add</button>      
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <table v-if="users.length > 0" border="1" cellpadding="8">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Birth Date</th>
          <th>Gender</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.birthDate }}</td>
          <td>{{ user.gender === 'male' ? 'Male' : 'Female' }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else-if="!loading && !error">No data available. Click "All" to load.</p>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.error {
  color: red;
}
</style>
