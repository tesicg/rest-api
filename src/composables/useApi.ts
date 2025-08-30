import { ref, onUnmounted } from 'vue'
import type { ApiError } from '@/types/api'

export function useApi<T>() {
    const data = ref<T | null>(null)
    const isLoading = ref(false)
    const error = ref<ApiError | null>(null)
    const controller = new AbortController()

    async function execute(fn: () => Promise<T>) {
        isLoading.value = true
        error.value = null
        try {
            const result = await fn()
            data.value = result
            return result
        } catch (err: any) {
            error.value = err
            throw err
        } finally {
            isLoading.value = false
        }
    }

    onUnmounted(() => controller.abort())

    return {
        data,
        isLoading,
        error,
        execute,
        signal: controller.signal,
    }
}
