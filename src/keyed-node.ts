import { Node } from './node';

type KeyedNodeOptions<K, E> = {
	previous?: KeyedNode<K, E> | null,
	next?: KeyedNode<K, E> | null,
	key: K,
	value: E
};

/** JavaScript implementation of a Node that can be used in a linked list. */
export class KeyedNode<K, E> extends Node<E, KeyedNode<K, E>> {
	#key: K;

	/**
	 * Creates a new node with the given value.
	 * @param options The options for the node, or the node to copy.
	 * @param [options.previous] The previous node.
	 * @param [options.next] The next node.
	 * @param options.key The key to be assigned to the node.
	 * @param options.value The value to be assigned to the node.
	 */
	constructor(options: KeyedNodeOptions<K, E>) {
		super(options);
		this.#key = options.key;
	}

	/**
	 * Gets the key.
	 * @returns The key.
	 */
	get key(): K {
		return this.#key;
	}

	/**
	 * Sets the key.
	 * @param key The key.
	 */
	set key(key: K) {
		this.#key = key;
	}

	/**
	 * Gets the string description of the class.
	 * @returns The string description of the class.
	 */
	override get [Symbol.toStringTag]() {
		return 'KeyedNode';
	}
}