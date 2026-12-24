# collections — Project Guidelines

TypeScript data-structure library (`@d1g1tal/collections`). ESM-only, targets ESNext, published to npm.

## Build & Test

```bash
pnpm install          # install deps (uses the pnpm version pinned in package.json#packageManager)
pnpm build            # compile TypeScript → dist/
pnpm type-check       # type-check without emitting
pnpm lint             # ESLint (strict + type-aware)
pnpm test             # run tests once (vitest)
pnpm test:watch       # watch mode
pnpm test:coverage    # coverage → tests/coverage/
```

Tests are excluded from ESLint. Coverage excludes `src/index.ts` and `src/types.ts`.

## Architecture

Fourteen exported classes, including the new `Deque`, `PriorityQueue`, `BiMap`, `MultiSet`, `SortedMap`, and `SortedSet` — see [src/index.ts](../src/index.ts) for the full list.

**Composition over inheritance** is the dominant pattern:
- `List<E>` wraps a private `Array<E>`.
- `LinkedMap<K,V>` composes `Map<K, KeyedNode<K,V>>` plus doubly-linked `#head`/`#tail` pointers.
- `MultiMap<K,V>` extends `Map<K, List<V>>`; `SetMultiMap<K,V>` extends `Map<K, Set<V>>`.
- `KeyedNode<K,E>` extends `Node<E, KeyedNode<K,E>>` to specialize the inherited links without runtime overrides.

Each collection is a **standalone class** in its own file (`src/<name>.ts`) with a matching test file (`tests/<name>.test.ts`).

## Conventions

**Private fields** use JavaScript `#` private fields. `KeyedNode` shares `Node`'s link storage through the inherited accessors.

**Internal helpers** belong in `src/internal/`. Do not export them from `src/index.ts`; package exports intentionally exclude `@d1g1tal/collections/internal/*`.

**Return values** — follow each method's contract. `List.add` and `MultiSet.remove` return `this`; `List.remove` returns the removed element or `undefined`, `List.removeIf` returns a count, and `LinkedMap.delete` returns a boolean.

**Error handling** — positional list mutations throw `RangeError` for invalid indices; out-of-bounds `get` calls return `undefined`.

**JSDoc** is required on every public method. Use the TypeScript JSDoc style:
- No `{Type}` annotations inside JSDoc tags — TypeScript types are the source of truth.
- `@param name description` and `@returns description` (no type braces).
- `@template T description` for generic type parameters.

**Linting** enforces `jsdoc/no-types` — the rule will fail if you add type annotations to `@param`/`@returns`.

**Exports** — add new collections to `src/index.ts`. The `./*` wildcard in `package.json` already maps extensionless subpaths such as `@d1g1tal/collections/list`. `./types` and `./internal/*` are blocked; import public types from the package root.

The package requires Node.js 24.11.1 or newer. Development requires Node.js 24.15.0 or newer because of the JSDoc lint tooling; the build tool requires Node.js 24.11.1 and uses native `await using` syntax. CI runs the full checks on the latest Node.js 24 and 26 releases, not the exact package minimum.

## Testing

Framework: Vitest. Pattern: nested `describe` per class/method, `it` per scenario.

```ts
describe('List', () => {
  describe('add', () => {
    it('should add an element to the end', () => { … });
    it('should throw RangeError when index is out of bounds', () => { … });
  });
});
```

Use `beforeEach` for shared setup. Use `expect().toEqual()` for value equality and `expect().toThrow(RangeError)` for error cases.

## Releases

Automated via Conventional Commits + git-cliff (pinned in CI). Any conventional `!` marker or breaking-change footer triggers a major release. Release eligibility is separate from changelog inclusion: every commit is included, but non-breaking refactors do not trigger releases. See [docs/release-process.md](../docs/release-process.md) for policy and validation commands.
