import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/features/products/admin-dashboard';
export default async function AdminPage() {
  if (!(await cookies()).has('admin_session')) redirect('/login');
  return <AdminDashboard/>;
}
