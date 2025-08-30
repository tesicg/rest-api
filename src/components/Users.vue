<script setup lang="ts">
import { onMounted } from 'vue'
import { useUsersStore } from '@/stores/usersStore'

const usersStore = useUsersStore()

onMounted(() => {
    if (usersStore.users.length === 0) {
        usersStore.fetchUsers()
    }
})
</script>

<template>
    <div class="component-container">
        <h2>Users (Total: {{ usersStore.totalUsers }})</h2>
        <button @click="usersStore.fetchUsers" :disabled="usersStore.isLoading">
            Refresh Users
        </button>
        <p v-if="usersStore.isLoading">Loading users...</p>
        <ul v-else>
            <li v-for="user in usersStore.users" :key="user.id">
                {{ user.name }}
            </li>
        </ul>
    </div>
</template>

<style scoped>
.component-container {
    border: 1px solid var(--color-border);
    padding: 1rem;
    border-radius: 8px;
}
ul {
    list-style: none;
    padding: 0;
}
li {
    padding: 0.25rem 0;
}
button {
    margin-bottom: 1rem;
}
</style>
