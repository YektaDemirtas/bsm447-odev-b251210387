export const DEFAULT_TAG = 'history';

const BASE_URL = 'https://dummyjson.com/posts/tag';

export async function fetchPostsByTag(tag = DEFAULT_TAG) {
  const response = await fetch(`${BASE_URL}/${encodeURIComponent(tag)}`);

  if (!response.ok) {
    throw new Error(`Sunucu hatası (${response.status})`);
  }

  const data = await response.json();
  return Array.isArray(data.posts) ? data.posts : [];
}
