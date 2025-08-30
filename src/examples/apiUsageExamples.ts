// Examples of how to use the new flexible API system

import BaseApi from '@/api/baseApi'
import { useResource } from '@/composables/useResource'
import { useApi } from '@/composables/useApi'

// Example 1: Direct API usage with custom endpoints
const api = new BaseApi()

// Fetch with query parameters
async function fetchPostsWithParams() {
    const posts = await api.get('/posts', { 
        userId: 1, 
        _limit: 10 
    })
    return posts
}

// Custom headers example
async function fetchWithAuth() {
    const data = await api.get('/protected-endpoint', undefined, {
        'Authorization': 'Bearer your-token-here'
    })
    return data
}

// Example 2: Using composables for any resource
export function useCustomResource() {
    // Can work with any endpoint now!
    const albums = useResource('albums')
    const comments = useResource('comments')
    const todos = useResource('todos')
    
    return {
        albums,
        comments, 
        todos
    }
}

// Example 3: Advanced API usage with different HTTP methods
export function useAdvancedApi() {
    const { execute, isLoading, error } = useApi()
    
    async function patchUser(id: number, updates: any) {
        return execute(() => 
            api.patch(`/users/${id}`, updates)
        )
    }
    
    async function searchPosts(query: string) {
        return execute(() =>
            api.get('/posts', { q: query, _sort: 'title' })
        )
    }
    
    return {
        patchUser,
        searchPosts,
        isLoading,
        error
    }
}
