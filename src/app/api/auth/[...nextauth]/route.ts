export { handlers as GET, handlers as POST } from "@/lib/auth";

/**
 * NextAuth re-exports both GET and POST as a single `handlers` object.
 * If you upgrade to a version that exposes them separately, change to:
 *   export const { GET, POST } = handlers;
 */
