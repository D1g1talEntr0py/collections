# collections
JavaScript Collections and Data Structures

[![npm version](https://img.shields.io/npm/v/@d1g1tal/collections?color=blue)](https://www.npmjs.com/package/@d1g1tal/collections)
[![npm downloads](https://img.shields.io/npm/dm/@d1g1tal/collections)](https://www.npmjs.com/package/@d1g1tal/collections)
[![CI](https://img.shields.io/github/actions/workflow/status/D1g1talEntr0py/collections/ci.yml?branch=main&label=CI)](https://github.com/D1g1talEntr0py/collections/actions/workflows/ci.yml)
[![codecov](https://img.shields.io/codecov/c/github/D1g1talEntr0py/collections?branch=main&label=coverage)](https://codecov.io/gh/D1g1talEntr0py/collections)
[![License: MIT](https://img.shields.io/github/license/D1g1talEntr0py/collections)](https://github.com/D1g1talEntr0py/collections/blob/main/LICENSE)
[![Node.js](https://img.shields.io/node/v/@d1g1tal/collections)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript->=5.6.0-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## About
This is a collection of TypeScript data structures and algorithms. The goal is to provide a comprehensive set of data structures and algorithms that can be used in TypeScript/JavaScript programs.

If you are looking for `EvictingCache`, it has been removed as it is its own [package](https://github.com/D1g1talEntr0py/evicting-cache) now

## Installation

```bash
# pnpm
pnpm add @d1g1tal/collections

# or npm
npm install @d1g1tal/collections
```

Upgrading from version 4? See the [version 5 migration guide](./docs/migration-v5.md).

The package is ESM-only and requires Node.js 24.11.1 or newer. Published types support TypeScript 5.6 and newer.

For development, use Node.js 24.15.0 or newer and pnpm (version pinned by `packageManager` in `package.json`). The build tool requires Node.js 24.11.1, while the current JSDoc lint tooling requires Node.js 24.15.0. CI runs the full checks on the latest Node.js 24 and 26 releases.

## Usage
Import classes from the package root:

```javascript
import { List } from '@d1g1tal/collections';
```

Or use extensionless class subpaths:

```javascript
import { List } from '@d1g1tal/collections/list';
import { LinkedMap } from '@d1g1tal/collections/linked-map';
```

Import shared TypeScript types from the root. The `/types` and `/internal/*` subpaths are not exported.

```ts
import type { Comparator, Mapper, Predicate, ReadonlyCollection } from '@d1g1tal/collections';
```

## Map Helper Methods

`LinkedMap`, `MultiMap`, and `SetMultiMap` provide the following Map-style helper methods:

- `getOrInsert(key, defaultValue)`
- `getOrInsertComputed(key, compute)`

For `LinkedMap`, both methods return the map value type (`V`).

For `MultiMap` and `SetMultiMap`, `defaultValue`/`compute` must be a collection (`List<V>` or `Set<V>`), matching `Map` semantics:

- If the key exists, they return the existing stored collection.
- If the key does not exist, they insert the supplied (or computed) collection and return it.

Use `add(key, value)` on `MultiMap` and `SetMultiMap` to append a single value to the collection for a key, creating it if necessary.

For both multimaps, `size` counts keys. Reading `valueCount` sums the current bucket sizes in O(keys). `MultiMap` counts repeated values; `SetMultiMap` counts a value once per key, not once across the whole map.

## Collection Types

| Type | Best for | Why use it |
| --- | --- | --- |
| `List` | General ordered data | Familiar array-style operations with a consistent collection API |
| `Deque` | Fast operations at both ends | Ring-buffer-backed front and back access |
| `LinkedList` | Frequent head operations and sequential traversal | Avoids shifting; doubly linked mode supports efficient removal at either end |
| `LinkedMap` | Ordered key/value data | Preserves order and lets you move entries to the front or back |
| `BiMap` | One-to-one key/value associations | Looks up either side and keeps an inverse view |
| `MultiMap` | One key with many values, duplicates allowed | Stores grouped values in a `List` per key |
| `SetMultiMap` | One key with many unique values | Stores grouped values in a `Set` per key |
| `MultiSet` | Counted occurrences | Tracks duplicate elements without storing a separate slot per occurrence |
| `PriorityQueue` | Repeated priority-based retrieval | Retrieves the comparator-smallest value from a binary min-heap |
| `SortedMap` | Ordered key/value data with navigation | Supports floor/ceiling, lower/higher, and range queries |
| `SortedSet` | Ordered unique values with navigation | Supports floor/ceiling, lower/higher, and range queries |
| `Stack` | LIFO workflows | Small, focused push/pop/peek abstraction |
| `Node` | Building custom linked structures | Low-level primitive used by linked collections |
| `KeyedNode` | Building custom keyed linked structures | Low-level node primitive for ordered key/value chains |

## Choosing a Type

Use `List` when you want the simplest ordered collection.

Use `Deque` for frequent insertion and removal at both ends.

Use `LinkedList` when you frequently add or remove at either end and traverse sequentially. Indexed lookup and insertion still walk the list, so use `List` for random access or index-heavy edits.

Use `LinkedMap` when order is part of the behavior, such as caches, recency lists, or prioritized registries.

Use `BiMap` when keys and values must both be unique and lookups are needed in both directions.

Use `MultiMap` when one key can intentionally map to repeated values.

Use `SetMultiMap` when one key maps to many values, but duplicates should be ignored.

Use `MultiSet` when values may repeat and their occurrence counts matter.

Use `PriorityQueue` when the next value should always be selected by priority rather than insertion order.

Use `SortedMap` or `SortedSet` when you need ordered navigation or half-open range queries. Their binary searches take O(log n), while insertion and deletion take O(n) because entries are stored in sorted arrays.

Use `Stack` for undo history, parser state, DFS traversal, or any last-in-first-out flow.

Most users will not need `Node` or `KeyedNode` directly unless they are extending the library or building custom linked data structures.

### List

Use case: maintain an ordered backlog, pipeline, or result set where indexed access and array-like operations are useful.

```javascript
import { List } from '@d1g1tal/collections';

const backlog = new List(['triage', 'build', 'ship']);

backlog.add('verify');
backlog.insert(1, 'design');

console.log(backlog.get(0)); // triage
console.log(backlog.contains('ship')); // true

backlog.remove('build');

console.log(backlog.toArray());
// ['triage', 'design', 'ship', 'verify']

backlog.forEach((step) => {
	console.log(step);
});

// triage
// design
// ship
// verify

```

`List` wraps an array: indexed reads are constant-time, while inserting or removing near the front or middle shifts later elements. `addAllFrom(iterable)` streams values without spreading them into arguments. If the source is a live iterator over the same list, take a snapshot first, e.g. `list.addAllFrom(list.toArray())`.

- `filter`, `map`, and `flatMap` return new lists. Their callbacks receive `(element, index, list)`, where `list` is the `List` itself.
- `reduce` calls `(accumulator, element, index, list)` and returns the final accumulator. `removeIf` returns the number removed.
- `sort()` mutates and returns the same list; `toSorted()` returns a sorted copy. Both use native array sorting, which places `undefined` after defined values without passing it to the comparator.

```javascript
const completed = backlog
	.filter((step) => step !== 'verify')
	.map((step) => step.toUpperCase());

console.log(completed.toArray());
// ['TRIAGE', 'DESIGN', 'SHIP']
```

`List.keys()`, `List.values()`, and `List.entries()` return native array iterators. `for...of` yields values.

### LinkedList

Use case: maintain a sequence with efficient front operations and traversal; choose doubly linked mode when tail removals are frequent.

The constructor and `LinkedList.from` accept an iterable first and an optional list type second. The type defaults to `LinkedList.Type.Singly`; pass the type directly, not inside an options object.

```javascript
import { LinkedList } from '@d1g1tal/collections';

const empty = new LinkedList();
const singly = new LinkedList([1, 2, 3], LinkedList.Type.Singly);
const doubly = new LinkedList([1, 2, 3], LinkedList.Type.Doubly);
const emptyDoubly = new LinkedList(undefined, LinkedList.Type.Doubly);

const fromIterable = LinkedList.from(new Set([1, 2, 3]));
const doublyFromIterable = LinkedList.from(new Set([1, 2, 3]), LinkedList.Type.Doubly);
```

```javascript
import { LinkedList } from '@d1g1tal/collections';

const queue = new LinkedList();

queue.addLast('job-1');
queue.addLast('job-2');
queue.addFirst('urgent-job');

console.log(queue.getFirst()); // urgent-job
console.log(queue.getLast()); // job-2

queue.removeFirst();
queue.insert(1, 'job-1.5');

console.log(queue.toArray());
// ['job-1', 'job-1.5', 'job-2']

for (const job of queue) {
	console.log(job);
}

// job-1
// job-1.5
// job-2

```

### Doubly Linked List

Use case: the same linked-list workflow as above, but better suited for reversing or traversing large lists where bidirectional links are beneficial.

```javascript
import { LinkedList } from '@d1g1tal/collections';

const timeline = new LinkedList(undefined, LinkedList.Type.Doubly);

timeline.addLast('draft');
timeline.addLast('review');
timeline.addLast('published');

timeline.reverse();

console.log(timeline.toArray());
// ['published', 'review', 'draft']

console.log(timeline.get(1)); // review
```

`addFirst`, `addLast`, and `removeFirst` are constant-time in either mode; `removeLast` is O(n) for a singly linked list and O(1) for a doubly linked list. Indexed operations require traversal. Use `size` or `contains` to distinguish absence from a stored `undefined`.

`values()` and `for...of` traverse live nodes from the head. `descendingValues()` traverses live nodes from the tail in doubly linked mode but takes a reverse snapshot in singly linked mode. Live iterators skip removed nodes and, after `clear()`, resume at the new head (forward) or tail (backward). Reversing the list may skip or revisit values. Completed iterators stay done.

### LinkedMap

Use case: keep items in a meaningful order and promote or demote entries without rebuilding the map.

```javascript
import { LinkedMap } from '@d1g1tal/collections';

const recentFiles = new LinkedMap();

recentFiles.addLast('README.md', '/docs/readme');
recentFiles.addLast('package.json', '/package');
recentFiles.addLast('tsconfig.json', '/tsconfig');

recentFiles.moveToLast('README.md');

console.log(Array.from(recentFiles.keys()));
// ['package.json', 'tsconfig.json', 'README.md']

console.log(recentFiles.getFirst()); // /package
console.log(recentFiles.getLast()); // /docs/readme
console.log(recentFiles.firstKey()); // package.json

recentFiles.set('README.md', '/docs/readme-v2'); // updates in place; does not reorder
recentFiles.delete('tsconfig.json');

const changelogPath = recentFiles.getOrInsert('CHANGELOG.md', '/docs/changelog');
console.log(changelogPath); // /docs/changelog

const packagePath = recentFiles.getOrInsertComputed('package.json', (key) => `/${key}`);
console.log(packagePath); // /package
```

`LinkedMap` accepts an iterable of `[key, value]` entries. Key lookup and endpoint reordering are constant-time on average; `set` and ordering mutators return the map. `set` updates existing values in place, while `addFirst` and `addLast` also move the entry. Use `delete(key)` for Map-style removal; `remove(key)` remains a deprecated alias. `getFirst()` and `getLast()` return `undefined` when empty, and `firstKey()`, `lastKey()`, `firstEntry()`, and `lastEntry()` expose the endpoints.

`keys()`, `values()`, `entries()`, and `for...of` (entries) follow the current linked order. Active iterators skip removed entries and resume at the new head after `clear()`. Moving entries can skip or revisit them. Completed iterators stay done.

### MultiMap

Use case: group several values under the same key when duplicates and insertion order matter.

```javascript
import { List, MultiMap } from '@d1g1tal/collections';

const ticketsByStatus = new MultiMap();

ticketsByStatus.add('open', 'INC-100');
ticketsByStatus.add('open', 'INC-101');
ticketsByStatus.add('open', 'INC-101');

console.log(Array.from(ticketsByStatus.get('open') ?? []));
// ['INC-100', 'INC-101', 'INC-101']

console.log(ticketsByStatus.hasValue('open', 'INC-101')); // true

ticketsByStatus.deleteValue('open', 'INC-100');

console.log(Array.from(ticketsByStatus.get('open') ?? []));
// ['INC-101', 'INC-101']

console.log(ticketsByStatus.valueCount); // 2
console.log(Array.from(ticketsByStatus.flatValues()));
// ['INC-101', 'INC-101']

const insertedTicket = ticketsByStatus.getOrInsert('pending', new List(['INC-200']));
console.log(Array.from(insertedTicket));
// ['INC-200']
console.log(Array.from(ticketsByStatus.get('pending') ?? []));
// ['INC-200']

const existingPending = ticketsByStatus.getOrInsert('pending', new List(['INC-201']));
console.log(Array.from(existingPending));
// ['INC-200']

const waitingList = ticketsByStatus.getOrInsertComputed('waiting', () => new List(['INC-300', 'INC-301']));
console.log(Array.from(waitingList));
// ['INC-300', 'INC-301']
```

`deleteValue(key, value)` removes only one matching value, including when `value` is `undefined`; use the inherited `delete(key)` to remove the entire key.

### SetMultiMap

Use case: model one-to-many relationships where duplicate values should be ignored automatically.

```javascript
import { SetMultiMap } from '@d1g1tal/collections';

const rolesByUser = new SetMultiMap();

rolesByUser.add('jason', 'admin');
rolesByUser.add('jason', 'editor');
rolesByUser.add('jason', 'editor');

console.log(Array.from(rolesByUser.get('jason') ?? []));
// ['admin', 'editor']

console.log(rolesByUser.hasValue('jason', 'admin')); // true

rolesByUser.deleteValue('jason', 'admin');

console.log(Array.from(rolesByUser.get('jason') ?? []));
// ['editor']

const insertedRole = rolesByUser.getOrInsert('alice', new Set(['viewer']));
console.log(Array.from(insertedRole));
// ['viewer']
console.log(Array.from(rolesByUser.get('alice') ?? []));
// ['viewer']

const existingAlice = rolesByUser.getOrInsertComputed('alice', () => new Set(['admin']));
console.log(Array.from(existingAlice));
// ['viewer']

const teamRoles = rolesByUser.getOrInsertComputed('team', () => new Set(['maintainer', 'reviewer']));
console.log(Array.from(teamRoles));
// ['maintainer', 'reviewer']
```

`SetMultiMap.deleteValue(key, value)` removes only that association, including an `undefined` value. Use `delete(key)` to remove the entire key. `flatValues()` iterates values in key and value insertion order.

### Stack

Use case: represent undo history, nested parser state, or any last-in-first-out control flow.

```javascript
import { Stack } from '@d1g1tal/collections';

const undoStack = new Stack();

undoStack.push('insert line');
undoStack.push('rename symbol');
undoStack.push('delete block');

console.log(undoStack.peek()); // delete block
console.log(undoStack.pop()); // delete block
console.log(undoStack.pop()); // rename symbol
console.log(undoStack.size); // 1
```

`Stack` can be initialized from an iterable in bottom-to-top order. Iteration and `toArray()` expose top-to-bottom order; `clear()` empties the stack and returns it for chaining.

### Deque

Use case: process values from either end without shifting an array on each operation.

```javascript
import { Deque } from '@d1g1tal/collections';

const tasks = new Deque(['build', 'test']);
tasks.pushFront('lint');
tasks.pushBack('release');

console.log(tasks.popFront()); // lint
console.log(tasks.popBack()); // release
console.log(tasks.toArray()); // ['build', 'test']
```

`Deque` is backed by a ring buffer. `pushFront`, `pushBack`, `popFront`, and `popBack` are amortized O(1), making it a good fit for a work queue that promotes urgent items at the front. `at()` is constant-time and supports negative indexes like `Array.at()`. Empty pops and peeks return `undefined`.

### PriorityQueue

Use case: repeatedly select the next item by priority.

```javascript
import { PriorityQueue } from '@d1g1tal/collections';

const queue = new PriorityQueue([5, 1, 4, 2]);
console.log(queue.peek()); // 1
console.log(queue.pop()); // 1
console.log([...queue.drain()]); // [2, 4, 5]
```

The queue is a min-heap by default and accepts a comparator as its second constructor argument. For objects, compare their priority fields:

```javascript
import { PriorityQueue } from '@d1g1tal/collections';

const jobs = new PriorityQueue(
	[{ name: 'report', priority: 2 }, { name: 'incident', priority: 1 }],
	(left, right) => left.priority - right.priority,
);

console.log(jobs.pop()?.name); // incident
```

`peek()` is O(1), while `push()` and `pop()` are O(log n); `remove(value)` scans the heap and is O(n). Duplicate values are retained. `toArray()` and ordinary iteration expose the internal heap layout, not priority order; use `drain()` to remove values in priority order. Draining is lazy, so values are removed only as the iterator is consumed. Comparator-equal values have no stable order.

### BiMap

Use case: maintain unique associations that can be looked up from either side.

```javascript
import { BiMap } from '@d1g1tal/collections';

const codes = new BiMap([['en', 'English'], ['fr', 'French']]);
console.log(codes.get('en')); // English
console.log(codes.inverse().get('French')); // fr
```

Each key and value can appear in at most one pair. Reassigning a key or value evicts any conflicting pair, which is useful when uniqueness must be enforced in both directions rather than checked by the caller. `inverse()` returns a live view that shares the same associations, so changes through either view are reflected in the other.

### MultiSet

Use case: count repeated values, such as tags, votes, or inventory.

```javascript
import { MultiSet } from '@d1g1tal/collections';

const inventory = new MultiSet(['apple', 'apple', 'pear']);
inventory.add('pear', 2);

console.log(inventory.count('pear')); // 3
console.log(inventory.size); // 5 occurrences
console.log(inventory.uniqueSize); // 2 distinct values
```

`add` and `remove` accept a positive safe-integer occurrence count. Removing more occurrences than are present removes only those available. `size` counts all occurrences; `uniqueSize` counts distinct elements. Iteration yields each occurrence in element insertion order.

`toArray()` allocates one slot per occurrence and throws `RangeError` if `size` exceeds `2^32 - 1`. For large counts, use `entries()` to iterate `[element, count]` pairs without expanding them.

### SortedMap and SortedSet

Use case: keep data ordered and efficiently find neighboring keys or values.

```javascript
import { SortedMap, SortedSet } from '@d1g1tal/collections';

const scores = new SortedMap([[30, 'gold'], [10, 'bronze'], [20, 'silver']]);
console.log(scores.floor(25)); // [20, 'silver']
console.log([...scores.range(10, 30)]); // [[10, 'bronze'], [20, 'silver']]

const thresholds = new SortedSet([10, 30, 20]);
console.log(thresholds.ceiling(15)); // 20
console.log([...thresholds.range(10, 30)]); // [10, 20]
```

`range(from, to)` is live and lazy. It includes `from` and excludes `to` in comparator order. Insertions and deletions during traversal can skip or repeat in-range items. Navigation and ranges yield entries for `SortedMap` and values for `SortedSet`.

The default comparator shared with `List` and `PriorityQueue` compares two numbers numerically and all other pairs as strings in JavaScript code-unit order. Mixing numbers and strings can break transitivity and cause lookups to miss stored items. Choose one consistent order for mixed inputs, for example:

```javascript
const byText = (a, b) => String(a).localeCompare(String(b), 'en');
const ids = new SortedSet([2, 10, '15', '2'], byText);
console.log([...ids]); // [10, '15', 2]
```

Comparator equality defines duplicates, so `2` and `'2'` are equivalent here. `SortedMap` updates the value of an equivalent key but retains the original key.

### Low-Level Primitives

`Node` and `KeyedNode` are building blocks for custom linked structures, not complete collections: they do not track a head, tail, size, or provide traversal on their own.

Node state is private at runtime. Subclasses that used `$value`, `$previous`, or `$next` must use the public `value`, `previous`, and `next` accessors instead. Object spread and JSON serialization no longer include the backing fields.

#### Node

Use `Node` when implementing a custom linked chain whose entries only need previous/next links and a value. `unlink()` reconnects its neighbors, but your structure must update its own head, tail, and size.

In TypeScript, `Node<E>` links to other `Node<E>` instances. A subclass can specify its own neighbor type, as `KeyedNode<K, E>` does by extending `Node<E, KeyedNode<K, E>>`. Both use the same inherited link accessors.

```javascript
import { Node } from '@d1g1tal/collections';

const head = new Node({ value: 'first' });
const tail = new Node({ previous: head, value: 'second' });
head.next = tail;

tail.unlink();

console.log(head.next); // null
```

#### KeyedNode

Use `KeyedNode` when each linked entry also needs a key, such as a custom ordered index that links identifiers to payloads. Its links point to other `KeyedNode` instances, while its `value` is inherited from `Node`.

```javascript
import { KeyedNode } from '@d1g1tal/collections';

const first = new KeyedNode({ key: 'user-1', value: { name: 'Ada' } });
const second = new KeyedNode({ previous: first, key: 'user-2', value: { name: 'Lin' } });
first.next = second;

console.log(second.previous?.key); // user-1
console.log(second.value.name); // Lin
```

Most application code should prefer `LinkedList` or `LinkedMap` over working with nodes directly.

## Benchmarks

The repository includes Mitata benchmarks for comparing equivalent operations, such as `List` with native arrays and linked collections with their native counterparts. Unmatched operations run in separate summaries rather than being ranked against unrelated workloads. Build the project before running the full collection benchmark suite:

```bash
pnpm benchmark   # Build, then run all benchmark suites
```
