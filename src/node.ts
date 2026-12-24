type NodeLink<E, N> = ([N] extends [never] ? Node<E> : N) | null;
type NodeOptions<E, N> = { previous?: NodeLink<E, N>, next?: NodeLink<E, N>, value: E };

/**
 * A node with optional links to neighboring nodes.
 * @template E The stored value type.
 * @template N The neighbor type, defaulting to plain nodes.
 */
export class Node<E, N extends Node<E> = never> {
	#value: E;
	#previous: NodeLink<E, N>;
	#next: NodeLink<E, N>;

	/**
	 * Creates a new node with the given value.
	 * @param options The options for the node, or the node to copy.
	 * @param options.value The value to be assigned to the node.
	 * @param options.previous The previous node.
	 * @param options.next The next node.
	 */
	constructor({ value, previous = null, next = null }: NodeOptions<E, NoInfer<N>>) {
		this.#value = value;
		this.#previous = previous;
		this.#next = next;
	}

	/**
	 * Gets the value of the node.
	 * @returns The value of the node.
	 */
	get value(): E {
		return this.#value;
	}

	/**
	 * Gets the previous node.
	 * @returns The previous node.
	 */
	get previous(): NodeLink<E, N> {
		return this.#previous;
	}

	/**
	 * Sets the previous node.
	 * @param previous The previous node.
	 */
	set previous(previous: NodeLink<E, N>) {
		this.#previous = previous;
	}

	/**
	 * Gets the next node.
	 * @returns The next node.
	 */
	get next(): NodeLink<E, N> {
		return this.#next;
	}

	/**
	 * Sets the next node.
	 * @param next The next node.
	 */
	set next(next: NodeLink<E, N>) {
		this.#next = next;
	}

	/**
	 * Sets the value of the node.
	 * @param value The value of the node.
	 */
	set value(value: E) {
		this.#value = value;
	}

	/** Unlinks this node from the list */
	unlink(): void {
		if (this.#previous !== null) { this.#previous.next = this.#next }

		if (this.#next !== null) { this.#next.previous = this.#previous }

		this.#previous = this.#next = null;
	}

	/**
	 * Returns a string description of the class.
	 * @returns A string description of the class.
	 */
	get [Symbol.toStringTag]() {
		return 'Node';
	}
}