import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DEFAULT_TAG, fetchPostsByTag } from '../services/postsApi';

export default function ListScreen({ navigation, route }) {
  const activeTag = route.params?.tag || DEFAULT_TAG;

  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return posts;
    }
    return posts.filter((post) =>
      (post.title ?? '').toLowerCase().includes(query)
    );
  }, [posts, searchQuery]);

  const loadPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPostsByTag(activeTag);
      setPosts(data);
    } catch (err) {
      setError('Yazılar yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  }, [activeTag]);

  useEffect(() => {
    setSearchQuery('');
    loadPosts();
  }, [loadPosts]);

  const renderPostItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => navigation.navigate('Detail', { post: item })}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="heart-outline" size={16} color="#EF4444" />
          <Text style={styles.metaText}>{item.reactions?.likes ?? 0} beğeni</Text>
        </View>

        <View style={styles.metaItem}>
          <Ionicons name="eye-outline" size={16} color="#64748B" />
          <Text style={styles.metaText}>{item.views ?? 0} görüntülenme</Text>
        </View>
      </View>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.statusText}>#{activeTag} yazıları yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={40} color="#64748B" />
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={loadPosts}>
          <Text style={styles.retryButtonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.tagBar}>
        <View style={styles.activeTagBadge}>
          <Ionicons name="pricetag-outline" size={15} color="#0369A1" />
          <Text style={styles.activeTagText}>Etiket: #{activeTag}</Text>
        </View>

        {activeTag !== DEFAULT_TAG && (
          <Pressable
            style={styles.resetTagButton}
            onPress={() => navigation.setParams({ tag: DEFAULT_TAG })}
          >
            <Ionicons name="arrow-undo-outline" size={14} color="#2563EB" />
            <Text style={styles.resetTagText}>#{DEFAULT_TAG}</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#64748B" />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Yazı başlığında ara..."
          placeholderTextColor="#94A3B8"
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <Pressable
            onPress={() => setSearchQuery('')}
            hitSlop={8}
            accessibilityLabel="Aramayı temizle"
          >
            <Ionicons name="close-circle" size={18} color="#94A3B8" />
          </Pressable>
        )}
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderPostItem}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.statusText}>
            {searchQuery.trim()
              ? 'Aramanızla eşleşen yazı bulunamadı.'
              : 'Gösterilecek yazı bulunamadı.'}
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  tagBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
  },
  activeTagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 6,
  },
  activeTagText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0369A1',
  },
  resetTagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 4,
  },
  resetTagText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 15,
    color: '#0F172A',
  },
  listContent: {
    padding: 16,
    paddingTop: 10,
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardPressed: {
    opacity: 0.85,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  centered: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  statusText: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 15,
    color: '#334155',
    textAlign: 'center',
    lineHeight: 22,
  },
  retryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
