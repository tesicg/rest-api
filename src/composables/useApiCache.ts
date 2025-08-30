export function useApiCache<T>() {
    const cache = new Map<string, T>()

    function get(key: string): T | undefined {
        return cache.get(key)
    }

    function set(key: string, data: T): void {
        cache.set(key, data)
    }

    function clear(key?: string) {
        if (key) cache.delete(key)
        else cache.clear()
    }

    return { get, set, clear }
}
