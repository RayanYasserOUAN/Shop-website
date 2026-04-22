/**
 * Entry point — redirects to authentication
 * The authentication screen IS the entry screen for ShopHub
 */
import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/authentication');
}