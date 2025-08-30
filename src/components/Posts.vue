<script setup lang="ts">
import { onMounted } from 'vue'
import { usePostsStore } from '@/stores/postsStore.ts'
import { storeToRefs } from 'pinia'

const store = usePostsStore()
const { posts, isLoading, totalPosts } = storeToRefs(store)
const { fetchPosts, deletePost } = store

onMounted(() => {
    fetchPosts()
})
</script>

<template>
    <section>
        <h2>Posts ({{ totalPosts }})</h2>
        <div v-if="isLoading">Loading posts...</div>
        <ul v-else>
            <li v-for="post in posts" :key="post.id" class="post-item">
                <div>
                    <h3>{{ post.title }}</h3>
                    <p>{{ post.body }}</p>
                </div>
                <button @click="deletePost(post.id)" class="delete-btn">Delete</button>
            </li>
        </ul>
    </section>
</template>

<style scoped>
.post-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--color-border);
}
.post-item:not(:last-child) {
    margin-bottom: 1rem;
}
.delete-btn {
    background-color: #ff6b6b;
    color: white;
    border: none;
    padding: 0.5em 1em;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
}
.delete-btn:hover {
    background-color: #ff4757;
}
ul {
    padding: 0;
}
li {
    list-style: none;
}
</style>
