import { cookies } from 'next/headers';
const cookieName = 'admin_session';
export async function token() { return (await cookies()).get(cookieName)?.value; }
export function sameOrigin(request: Request) {
  const expected = process.env.ADMIN_ORIGIN ?? new URL(request.url).origin;
  return request.headers.get('origin') === expected;
}
export const SESSION_COOKIE_NAME = cookieName;
