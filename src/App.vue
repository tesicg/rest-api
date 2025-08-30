<template>
    <div class="app">
        <nav class="nav-tabs">
            <button 
                @click="activeTab = 'demo'" 
                :class="{ active: activeTab === 'demo' }"
                class="nav-tab"
            >
                🚀 Advanced API Demo
            </button>
            <button 
                @click="activeTab = 'basic'" 
                :class="{ active: activeTab === 'basic' }"
                class="nav-tab"
            >
                📝 Basic CRUD Demo
            </button>
        </nav>

        <main>
            <!-- Advanced API Demo Tab -->
            <div v-if="activeTab === 'demo'">
                <ApiDemo />
            </div>

            <!-- Basic CRUD Demo Tab -->
            <div v-if="activeTab === 'basic'">
                <header>
                    <h1>Pinia CRUD Demo with Reusable API</h1>
                    <p class="subtitle">Basic Posts and Users management using the new composable architecture</p>
                </header>
                <div class="basic-demo">
                    <Posts />
                    <Users />
                </div>
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Posts from '@/components/Posts.vue'
import Users from '@/components/Users.vue'
import ApiDemo from '@/components/ApiDemo.vue'

const activeTab = ref('demo')
</script>

<style scoped>
.app {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 1rem;
}

.nav-tabs {
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
    gap: 1rem;
}

.nav-tab {
    padding: 1rem 2rem;
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    cursor: pointer;
    font-size: 1.1rem;
    font-weight: 600;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.nav-tab:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-2px);
}

.nav-tab.active {
    background: white;
    color: #2c3e50;
    border-color: white;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

main {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    min-height: calc(100vh - 120px);
    backdrop-filter: blur(10px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

header {
    text-align: center;
    padding: 2rem;
    border-bottom: 1px solid var(--color-border);
    margin-bottom: 2rem;
}

header h1 {
    color: #2c3e50;
    margin-bottom: 0.5rem;
    font-size: 2.5rem;
}

.subtitle {
    color: #666;
    font-size: 1.1rem;
    margin: 0;
}

.basic-demo {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 0 2rem 2rem;
}

@media (max-width: 768px) {
    .nav-tabs {
        flex-direction: column;
        align-items: center;
    }
    
    .nav-tab {
        width: 100%;
        max-width: 300px;
    }
    
    .basic-demo {
        grid-template-columns: 1fr;
        padding: 0 1rem 1rem;
    }
    
    .app {
        padding: 0.5rem;
    }
}
</style>
