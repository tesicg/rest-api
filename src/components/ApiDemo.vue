<template>
    <div class="api-demo">
        <h1>🚀 Advanced API Demo - Flexible Architecture</h1>
        
        <!-- Posts with Advanced Filtering -->
        <section class="demo-section">
            <h2>📝 Posts with Advanced Filtering</h2>
            <div class="view-controls">
                <div class="view-toggle">
                    <button 
                        @click="postsViewMode = 'cards'" 
                        :class="{ active: postsViewMode === 'cards' }"
                        class="view-btn"
                    >
                        🎴 Cards
                    </button>
                    <button 
                        @click="postsViewMode = 'table'" 
                        :class="{ active: postsViewMode === 'table' }"
                        class="view-btn"
                    >
                        📊 Table
                    </button>
                </div>
            </div>
            <div class="controls">
                <div class="control-group">
                    <label>User ID Filter:</label>
                    <select v-model="postFilters.userId">
                        <option value="">All Users</option>
                        <option v-for="n in 10" :key="n" :value="n">User {{ n }}</option>
                    </select>
                </div>
                <div class="control-group">
                    <label>Limit Results:</label>
                    <select v-model="postFilters.limit">
                        <option value="">No Limit</option>
                        <option value="5">5 Posts</option>
                        <option value="10">10 Posts</option>
                        <option value="20">20 Posts</option>
                    </select>
                </div>
                <div class="control-group">
                    <label>Sort By:</label>
                    <select v-model="postFilters.sort">
                        <option value="">Default</option>
                        <option value="title">Title</option>
                        <option value="id">ID</option>
                    </select>
                </div>
                <button @click="fetchFilteredPosts" :disabled="postsLoading" class="fetch-btn">
                    {{ postsLoading ? 'Loading...' : 'Fetch Filtered Posts' }}
                </button>
            </div>
            <div v-if="postsError" class="error">
                Error: {{ postsError.message }}
            </div>
            <div class="results" v-if="filteredPosts.length">
                <h3>Results ({{ filteredPosts.length }} posts):</h3>
                
                <!-- Card View -->
                <div v-if="postsViewMode === 'cards'" class="post-grid">
                    <div v-for="post in filteredPosts" :key="post.id" class="post-card">
                        <h4>{{ post.title }}</h4>
                        <p>{{ post.body.substring(0, 100) }}...</p>
                        <small>User ID: {{ post.userId }} | Post ID: {{ post.id }}</small>
                    </div>
                </div>
                
                <!-- Table View -->
                <div v-else class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>User ID</th>
                                <th>Title</th>
                                <th>Body</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="post in filteredPosts" :key="post.id">
                                <td>{{ post.id }}</td>
                                <td>{{ post.userId }}</td>
                                <td class="title-cell">{{ post.title }}</td>
                                <td class="body-cell">{{ post.body.substring(0, 80) }}...</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Comments with Pagination -->
        <section class="demo-section">
            <h2>💬 Comments with Pagination</h2>
            <div class="view-controls">
                <div class="view-toggle">
                    <button 
                        @click="commentsViewMode = 'cards'" 
                        :class="{ active: commentsViewMode === 'cards' }"
                        class="view-btn"
                    >
                        🎴 Cards
                    </button>
                    <button 
                        @click="commentsViewMode = 'table'" 
                        :class="{ active: commentsViewMode === 'table' }"
                        class="view-btn"
                    >
                        📊 Table
                    </button>
                </div>
            </div>
            <div class="controls">
                <div class="control-group">
                    <label>Post ID:</label>
                    <input v-model.number="commentFilters.postId" type="number" min="1" max="100" placeholder="Enter post ID">
                </div>
                <div class="control-group">
                    <label>Page Size:</label>
                    <select v-model="commentFilters.limit">
                        <option value="5">5 per page</option>
                        <option value="10">10 per page</option>
                        <option value="20">20 per page</option>
                    </select>
                </div>
                <div class="control-group">
                    <label>Start from:</label>
                    <input v-model.number="commentFilters.start" type="number" min="0" placeholder="Start index">
                </div>
                <button @click="fetchComments" :disabled="commentsLoading" class="fetch-btn">
                    {{ commentsLoading ? 'Loading...' : 'Fetch Comments' }}
                </button>
            </div>
            <div v-if="commentsError" class="error">
                Error: {{ commentsError.message }}
            </div>
            <div class="results" v-if="comments.length">
                <h3>Comments ({{ comments.length }} results):</h3>
                
                <!-- Card View -->
                <div v-if="commentsViewMode === 'cards'" class="comment-list">
                    <div v-for="comment in comments" :key="comment.id" class="comment-card">
                        <h4>{{ comment.name }}</h4>
                        <p><strong>{{ comment.email }}</strong></p>
                        <p>{{ comment.body }}</p>
                        <small>Comment ID: {{ comment.id }} | Post ID: {{ comment.postId }}</small>
                    </div>
                </div>
                
                <!-- Table View -->
                <div v-else class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Post ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Body</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="comment in comments" :key="comment.id">
                                <td>{{ comment.id }}</td>
                                <td>{{ comment.postId }}</td>
                                <td class="name-cell">{{ comment.name }}</td>
                                <td class="email-cell">{{ comment.email }}</td>
                                <td class="body-cell">{{ comment.body.substring(0, 60) }}...</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Albums with Search -->
        <section class="demo-section">
            <h2>🎵 Albums with Search & User Filter</h2>
            <div class="view-controls">
                <div class="view-toggle">
                    <button 
                        @click="albumsViewMode = 'cards'" 
                        :class="{ active: albumsViewMode === 'cards' }"
                        class="view-btn"
                    >
                        🎴 Cards
                    </button>
                    <button 
                        @click="albumsViewMode = 'table'" 
                        :class="{ active: albumsViewMode === 'table' }"
                        class="view-btn"
                    >
                        📊 Table
                    </button>
                </div>
            </div>
            <div class="controls">
                <div class="control-group">
                    <label>Search Title:</label>
                    <input v-model="albumFilters.search" type="text" placeholder="Search album titles...">
                </div>
                <div class="control-group">
                    <label>User ID:</label>
                    <select v-model="albumFilters.userId">
                        <option value="">All Users</option>
                        <option v-for="n in 10" :key="n" :value="n">User {{ n }}</option>
                    </select>
                </div>
                <button @click="fetchAlbums" :disabled="albumsLoading" class="fetch-btn">
                    {{ albumsLoading ? 'Loading...' : 'Search Albums' }}
                </button>
            </div>
            <div v-if="albumsError" class="error">
                Error: {{ albumsError.message }}
            </div>
            <div class="results" v-if="albums.length">
                <h3>Albums ({{ albums.length }} found):</h3>
                
                <!-- Card View -->
                <div v-if="albumsViewMode === 'cards'" class="album-grid">
                    <div v-for="album in albums" :key="album.id" class="album-card">
                        <h4>{{ album.title }}</h4>
                        <small>Album ID: {{ album.id }} | User ID: {{ album.userId }}</small>
                    </div>
                </div>
                
                <!-- Table View -->
                <div v-else class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>User ID</th>
                                <th>Title</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="album in albums" :key="album.id">
                                <td>{{ album.id }}</td>
                                <td>{{ album.userId }}</td>
                                <td class="title-cell">{{ album.title }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Custom API Endpoints -->
        <section class="demo-section">
            <h2>🔧 Custom API Endpoints</h2>
            <div class="view-controls">
                <div class="view-toggle">
                    <button 
                        @click="customViewMode = 'cards'" 
                        :class="{ active: customViewMode === 'cards' }"
                        class="view-btn"
                    >
                        🎴 Cards
                    </button>
                    <button 
                        @click="customViewMode = 'table'" 
                        :class="{ active: customViewMode === 'table' }"
                        class="view-btn"
                    >
                        📊 Table
                    </button>
                </div>
            </div>
            <div class="controls">
                <div class="control-group">
                    <label>Endpoint:</label>
                    <select v-model="customEndpoint">
                        <option value="todos">Todos</option>
                        <option value="photos">Photos</option>
                        <option value="users">Users</option>
                    </select>
                </div>
                <div class="control-group">
                    <label>Limit:</label>
                    <input v-model.number="customLimit" type="number" min="1" max="50" placeholder="Max results">
                </div>
                <button @click="fetchCustomData" :disabled="customLoading" class="fetch-btn">
                    {{ customLoading ? 'Loading...' : `Fetch ${customEndpoint}` }}
                </button>
            </div>
            <div v-if="customError" class="error">
                Error: {{ customError.message }}
            </div>
            <div class="results" v-if="customData.length">
                <h3>{{ customEndpoint }} ({{ customData.length }} results):</h3>
                
                <!-- Card View -->
                <div v-if="customViewMode === 'cards'" class="custom-grid">
                    <div v-for="item in customData" :key="item.id" class="custom-card">
                        <h4 v-if="item.title">{{ item.title }}</h4>
                        <h4 v-else-if="item.name">{{ item.name }}</h4>
                        <p v-if="item.completed !== undefined">
                            Status: {{ item.completed ? '✅ Completed' : '⏳ Pending' }}
                        </p>
                        <p v-if="item.email">📧 {{ item.email }}</p>
                        <p v-if="item.url">🖼️ <a :href="item.url" target="_blank">View Image</a></p>
                        <small>ID: {{ item.id }}</small>
                    </div>
                </div>
                
                <!-- Table View -->
                <div v-else class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th v-if="customEndpoint === 'todos'">User ID</th>
                                <th v-if="customEndpoint === 'photos'">Album ID</th>
                                <th>Title/Name</th>
                                <th v-if="customEndpoint === 'todos'">Status</th>
                                <th v-if="customEndpoint === 'users'">Email</th>
                                <th v-if="customEndpoint === 'photos'">Thumbnail</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in customData" :key="item.id">
                                <td>{{ item.id }}</td>
                                <td v-if="customEndpoint === 'todos'">{{ item.userId }}</td>
                                <td v-if="customEndpoint === 'photos'">{{ item.albumId }}</td>
                                <td class="title-cell">{{ item.title || item.name }}</td>
                                <td v-if="customEndpoint === 'todos'">
                                    <span :class="item.completed ? 'status-completed' : 'status-pending'">
                                        {{ item.completed ? '✅ Completed' : '⏳ Pending' }}
                                    </span>
                                </td>
                                <td v-if="customEndpoint === 'users'" class="email-cell">{{ item.email }}</td>
                                <td v-if="customEndpoint === 'photos'" class="image-cell">
                                    <img v-if="item.thumbnailUrl" :src="item.thumbnailUrl" :alt="item.title" class="thumbnail">
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useApi } from '@/composables/useApi'
import BaseApi from '@/api/baseApi'

// API instance
const api = new BaseApi()

// View modes for different sections
const postsViewMode = ref<'cards' | 'table'>('cards')
const commentsViewMode = ref<'cards' | 'table'>('cards')
const albumsViewMode = ref<'cards' | 'table'>('cards')
const customViewMode = ref<'cards' | 'table'>('cards')

// Posts filtering
const postFilters = reactive({
    userId: '',
    limit: '',
    sort: ''
})

const { execute: executePostsQuery, isLoading: postsLoading, error: postsError } = useApi<any[]>()
const filteredPosts = ref<any[]>([])

async function fetchFilteredPosts() {
    try {
        const params: any = {}
        if (postFilters.userId) params.userId = postFilters.userId
        if (postFilters.limit) params._limit = postFilters.limit
        if (postFilters.sort) params._sort = postFilters.sort

        const posts = await executePostsQuery(() => api.get('/posts', params))
        filteredPosts.value = posts
    } catch (err) {
        console.error('Failed to fetch filtered posts:', err)
    }
}

// Comments with pagination
const commentFilters = reactive({
    postId: null as number | null,
    limit: 10,
    start: 0
})

const { execute: executeCommentsQuery, isLoading: commentsLoading, error: commentsError } = useApi<any[]>()
const comments = ref<any[]>([])

async function fetchComments() {
    try {
        const params: any = {}
        if (commentFilters.postId) params.postId = commentFilters.postId
        if (commentFilters.limit) params._limit = commentFilters.limit
        if (commentFilters.start) params._start = commentFilters.start

        const result = await executeCommentsQuery(() => api.get('/comments', params))
        comments.value = result
    } catch (err) {
        console.error('Failed to fetch comments:', err)
    }
}

// Albums with search
const albumFilters = reactive({
    search: '',
    userId: ''
})

const { execute: executeAlbumsQuery, isLoading: albumsLoading, error: albumsError } = useApi<any[]>()
const albums = ref<any[]>([])

async function fetchAlbums() {
    try {
        const params: any = {}
        if (albumFilters.userId) params.userId = albumFilters.userId
        if (albumFilters.search) params.title_like = albumFilters.search

        const result = await executeAlbumsQuery(() => api.get('/albums', params))
        albums.value = result
    } catch (err) {
        console.error('Failed to fetch albums:', err)
    }
}

// Custom endpoints
const customEndpoint = ref('todos')
const customLimit = ref(10)
const { execute: executeCustomQuery, isLoading: customLoading, error: customError } = useApi<any[]>()
const customData = ref<any[]>([])

async function fetchCustomData() {
    try {
        const params: any = {}
        if (customLimit.value) params._limit = customLimit.value

        const result = await executeCustomQuery(() => api.get(`/${customEndpoint.value}`, params))
        customData.value = result
    } catch (err) {
        console.error('Failed to fetch custom data:', err)
    }
}
</script>

<style scoped>
.api-demo {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.api-demo h1 {
    text-align: center;
    color: #2c3e50;
    margin-bottom: 2rem;
    font-size: 2.5rem;
}

.demo-section {
    background: white;
    border: 1px solid #e1e8ed;
    border-radius: 12px;
    padding: 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.demo-section h2 {
    color: #2c3e50;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
    border-bottom: 2px solid #3498db;
    padding-bottom: 0.5rem;
}

.view-controls {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 1rem;
}

.view-toggle {
    display: flex;
    background: #f8f9fa;
    border-radius: 8px;
    padding: 4px;
    gap: 2px;
}

.view-btn {
    padding: 0.5rem 1rem;
    background: transparent;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    color: #666;
    transition: all 0.2s ease;
}

.view-btn:hover {
    background: rgba(52, 152, 219, 0.1);
    color: #3498db;
}

.view-btn.active {
    background: #3498db;
    color: white;
    box-shadow: 0 2px 4px rgba(52, 152, 219, 0.3);
}

.controls {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1.5rem;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: 8px;
    align-items: end;
}

.control-group {
    display: flex;
    flex-direction: column;
    min-width: 150px;
}

.control-group label {
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #555;
    font-size: 0.9rem;
}

.control-group select,
.control-group input {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 0.9rem;
}

.control-group select:focus,
.control-group input:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.fetch-btn {
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    min-height: 44px;
}

.fetch-btn:hover:not(:disabled) {
    background: linear-gradient(135deg, #2980b9, #21618c);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.fetch-btn:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

.error {
    background: #fee;
    color: #c0392b;
    padding: 1rem;
    border-radius: 6px;
    border-left: 4px solid #e74c3c;
    margin-bottom: 1rem;
    font-weight: 500;
}

.results {
    margin-top: 1.5rem;
}

.results h3 {
    color: #27ae60;
    margin-bottom: 1rem;
    font-size: 1.2rem;
}

.post-grid,
.album-grid,
.custom-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1rem;
}

.post-card,
.album-card,
.custom-card {
    background: white;
    border: 1px solid #e1e8ed;
    border-radius: 8px;
    padding: 1rem;
    transition: all 0.3s ease;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.post-card:hover,
.album-card:hover,
.custom-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    border-color: #3498db;
}

.post-card h4,
.album-card h4,
.custom-card h4 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
}

.post-card p {
    color: #666;
    line-height: 1.4;
    margin-bottom: 0.5rem;
}

.post-card small,
.album-card small,
.custom-card small {
    color: #888;
    font-size: 0.8rem;
}

.comment-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.comment-card {
    background: white;
    border: 1px solid #e1e8ed;
    border-radius: 8px;
    padding: 1rem;
    transition: all 0.3s ease;
}

.comment-card:hover {
    border-color: #3498db;
    box-shadow: 0 2px 8px rgba(52, 152, 219, 0.1);
}

.comment-card h4 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
}

.comment-card p {
    margin-bottom: 0.5rem;
    line-height: 1.4;
}

.comment-card p strong {
    color: #3498db;
}

.custom-card a {
    color: #3498db;
    text-decoration: none;
}

.custom-card a:hover {
    text-decoration: underline;
}

/* Table Styles */
.table-container {
    overflow-x: auto;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.data-table {
    width: 100%;
    border-collapse: collapse;
    background: white;
    font-size: 0.9rem;
}

.data-table th {
    background: linear-gradient(135deg, #3498db, #2980b9);
    color: white;
    padding: 1rem 0.75rem;
    text-align: left;
    font-weight: 600;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.data-table th:first-child {
    border-top-left-radius: 8px;
}

.data-table th:last-child {
    border-top-right-radius: 8px;
}

.data-table td {
    padding: 0.75rem;
    border-bottom: 1px solid #e1e8ed;
    vertical-align: top;
}

.data-table tbody tr:hover {
    background: #f8f9fa;
}

.data-table tbody tr:last-child td {
    border-bottom: none;
}

.title-cell {
    font-weight: 500;
    color: #2c3e50;
    max-width: 200px;
}

.body-cell {
    color: #666;
    line-height: 1.4;
    max-width: 250px;
}

.name-cell {
    font-weight: 500;
    color: #2c3e50;
}

.email-cell {
    color: #3498db;
    font-family: monospace;
    font-size: 0.85rem;
}

.status-completed {
    color: #27ae60;
    font-weight: 500;
}

.status-pending {
    color: #f39c12;
    font-weight: 500;
}

.image-cell {
    text-align: center;
}

.thumbnail {
    width: 40px;
    height: 40px;
    border-radius: 4px;
    object-fit: cover;
    border: 1px solid #ddd;
}

/* Responsive table */
@media (max-width: 768px) {
    .data-table {
        font-size: 0.8rem;
    }
    
    .data-table th,
    .data-table td {
        padding: 0.5rem 0.25rem;
    }
    
    .title-cell,
    .body-cell {
        max-width: 120px;
    }
    
    .view-controls {
        justify-content: center;
    }
}

@media (max-width: 768px) {
    .controls {
        flex-direction: column;
    }
    
    .control-group {
        min-width: 100%;
    }
    
    .post-grid,
    .album-grid,
    .custom-grid {
        grid-template-columns: 1fr;
    }
}
</style>
