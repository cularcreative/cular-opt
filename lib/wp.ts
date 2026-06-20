export const WP_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'https://cularcreative.com';

export async function fetchWordPress(path: string) {
  const res = await fetch(`${WP_API_URL}${path}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch WordPress data');
  return res.json();
}
