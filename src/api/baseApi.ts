import type { RequestOptions, ApiError } from '@/types/api'

export default class BaseApi {
    private baseUrl: string
    private defaultHeaders: Record<string, string>

    constructor(
        baseUrl: string = 'https://jsonplaceholder.typicode.com',
        defaultHeaders: Record<string, string> = {}
    ) {
        // Strip trailing slash
        this.baseUrl = baseUrl.replace(/\/+$/, '')
        this.defaultHeaders = defaultHeaders
    }

    private buildQuery(params?: RequestOptions['params']): string {
        if (!params) return ''
        const query = Object.entries(params)
            .filter(([, v]) => v !== undefined && v !== null)
            .map(
                ([k, v]) =>
                    `${encodeURIComponent(k)}=${encodeURIComponent(
                        typeof v === 'object' ? JSON.stringify(v) : v
                    )}`
            )
            .join('&')
        return query ? `?${query}` : ''
    }

    private async handleResponse<T>(res: Response): Promise<T> {
        const contentType = res.headers.get('content-type') || ''
        const isJSON = contentType.includes('application/json')
        
        // Parse body if any
        let body: any = null
        if (res.status !== 204) {
            body = isJSON ? await res.json() : await res.text()
        }

        if (!res.ok) {
            const message =
                (isJSON && body && (body.message || body.error)) ||
                res.statusText ||
                'API Error'
            const err = new Error(message) as ApiError
            err.status = res.status
            err.body = body
            throw err
        }
        return body
    }

    private async request<T>(
        method: string,
        path: string,
        opts: RequestOptions = {}
    ): Promise<T> {
        const url =
            this.baseUrl +
            '/' +
            path.replace(/^\/+/, '') +
            this.buildQuery(opts.params)
        
        const headers = {
            'Content-Type': 'application/json',
            ...this.defaultHeaders,
            ...opts.headers,
        }

        const init: RequestInit = {
            method,
            headers,
            signal: opts.signal,
            body:
                method === 'GET' || method === 'HEAD'
                    ? undefined
                    : JSON.stringify(opts.data),
        }

        const res = await fetch(url, init)
        return this.handleResponse<T>(res)
    }

    get<T>(
        path: string,
        params?: RequestOptions['params'],
        headers?: RequestOptions['headers']
    ): Promise<T> {
        return this.request<T>('GET', path, { params, headers })
    }

    post<T>(
        path: string,
        data?: RequestOptions['data'],
        params?: RequestOptions['params'],
        headers?: RequestOptions['headers']
    ): Promise<T> {
        return this.request<T>('POST', path, { data, params, headers })
    }

    put<T>(
        path: string,
        data?: RequestOptions['data'],
        params?: RequestOptions['params'],
        headers?: RequestOptions['headers']
    ): Promise<T> {
        return this.request<T>('PUT', path, { data, params, headers })
    }

    patch<T>(
        path: string,
        data?: RequestOptions['data'],
        params?: RequestOptions['params'],
        headers?: RequestOptions['headers']
    ): Promise<T> {
        return this.request<T>('PATCH', path, { data, params, headers })
    }

    delete<T>(
        path: string,
        params?: RequestOptions['params'],
        headers?: RequestOptions['headers']
    ): Promise<T> {
        return this.request<T>('DELETE', path, { params, headers })
    }
}
