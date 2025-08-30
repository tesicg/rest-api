import { defineStore } from 'pinia'
import { useResource } from '@/composables/useResource'
import type { User } from '@/types/types'

export const useUsersStore = defineStore('users', () => {
    const {
        items: users,
        total,
        isLoading,
        error,
        fetchAll: fetchUsers,
    } = useResource<User>('users')

    return {
        users,
        totalUsers: total,
        isLoading,
        error,
        fetchUsers,
    }
})
