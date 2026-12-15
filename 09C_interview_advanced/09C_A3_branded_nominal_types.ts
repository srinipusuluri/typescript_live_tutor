/**
 * TypeScript Zero-to-Practice | 09C Interview Q&A: Advanced | Lesson A3: A3. Branded (nominal) types
 *
 * ❓ Interview question: TypeScript is structural — how can you make two string
 * types incompatible, like UserId and OrderId?  ✅ Answer: Use a brand:
 * intersect the base type with a unique phantom property, e.g. string & {
 * __brand: 'UserId' }. The brand exists only at compile time, so you create
 * values through a small constructor function. It prevents mixing up IDs.
 *
 * NOTE: this lesson deliberately contains type errors (see the 'error' comments).
 *       tsx still runs it, but 'tsc' reports them; it is excluded from 'npm run check'.
 *
 * Sample output (Node):
 *     loading user u-1
 *     loading user o-9
 *     loading user u-2
 *
 * Run:        npx tsx 09C_A3_branded_nominal_types.ts
 * Type-check: npx tsc --noEmit   (from the repo root)
 */

type Brand<T, B extends string> = T & { readonly __brand: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

const userId = (s: string) => s as UserId;
const orderId = (s: string) => s as OrderId;

function loadUser(id: UserId) { console.log("loading user", id); }

loadUser(userId("u-1"));
loadUser(orderId("o-9"));        // error: OrderId is not assignable to UserId
loadUser("u-2");                 // error: plain string is not a UserId

export {};  // makes this file a module so names do not clash with other lessons
