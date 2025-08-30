import { defineStore } from 'pinia'
import { useResource } from '@/composables/useResource'
import type { Post } from '@/types/types'

export const usePostsStore = defineStore('posts', () => {
    const {
        items: posts,
        total,
        isLoading,
        error,
        fetchAll: fetchPosts,
        createItem: addPost,
        deleteItem: deletePost,
    } = useResource<Post>('posts')

    return {
        posts,
        totalPosts: total,
        isLoading,
        error,
        fetchPosts,
        addPost,
        deletePost,
    }
})
