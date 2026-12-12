import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_POSTS_KEY = '@bsm447_saved_posts';

export async function getSavedPosts() {
  try {
    const raw = await AsyncStorage.getItem(SAVED_POSTS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

export async function isPostSaved(postId) {
  const posts = await getSavedPosts();
  return posts.some((item) => item.id === postId);
}

export async function savePost(post) {
  const posts = await getSavedPosts();
  if (posts.some((item) => item.id === post.id)) {
    return posts;
  }
  const updated = [post, ...posts];
  await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(updated));
  return updated;
}

export async function removeSavedPost(postId) {
  const posts = await getSavedPosts();
  const updated = posts.filter((item) => item.id !== postId);
  await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(updated));
  return updated;
}
