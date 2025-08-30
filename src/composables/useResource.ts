import { ref, computed } from 'vue'
import BaseApi from '@/api/baseApi'
import { useApi } from './useApi'

export function useResource<T extends { id: number | string }>(path: string) {
    const api = new BaseApi()
    const items = ref<T[]>([])
    const { data, isLoading, error, execute, signal } = useApi<T | T[] | void>()

    /** Fetch all with optional query params */
    async function fetchAll(params?: Record<string, any>): Promise<T[] | null> {
        const res = await execute(() =>
            api.get<T[]>(path, params, undefined)
        ) as T[] | null
        if (res && Array.isArray(res)) {
            items.value = res
        }
        return res
    }

    /** Fetch single by ID */
    function fetchById(id: number | string): Promise<T | null> {
        return execute(() => api.get<T>(`${path}/${id}`, undefined, undefined)) as Promise<T | null>
    }

    /** Create & push locally */
    async function createItem(payload: Omit<T, 'id'>): Promise<T | null> {
        const newItem = await execute(() => api.post<T>(path, payload)) as T | null
        if (newItem) {
            items.value = [...items.value, newItem] as T[]
        }
        return newItem
    }

    /** Replace locally */
    async function updateItem(id: number | string, payload: Partial<T>): Promise<T | null> {
        const updated = await execute(() =>
            api.put<T>(`${path}/${id}`, payload)
        ) as T | null
        if (updated) {
            const updatedItems = items.value.map((x) => (x.id === id ? updated as T : x))
            items.value = updatedItems as T[]
        }
        return updated
    }

    /** Delete & remove locally */
    async function deleteItem(id: number | string): Promise<void> {
        await execute(() => api.delete<void>(`${path}/${id}`))
        // Only remove from local state if the API call succeeded (no exception thrown)
        items.value = items.value.filter((x) => x.id !== id)
    }

    const total = computed(() => items.value.length)

    return {
        items,
        total,
        isLoading,
        error,
        fetchAll,
        fetchById,
        createItem,
        updateItem,
        deleteItem,
        // raw last response
        response: data,
        signal,
    }
}
