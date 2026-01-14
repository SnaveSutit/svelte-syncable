import { get, writable, type Writable } from 'svelte/store'

export type Observable<T> = Writable<T> & {
	get(): T
}

/**
 * Create a {@link writable} store that also has a get() method to retrieve the current value.
 * @param value The initial value of the store
 */
export function observable<T>(value: T): Observable<T> {
	return {
		...writable(value),
		get() {
			return get(this)
		},
	}
}
