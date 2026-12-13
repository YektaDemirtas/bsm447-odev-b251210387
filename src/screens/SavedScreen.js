import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getSavedPosts, removeSavedPost } from '../storage/savedPostsStorage';
import { confirmRemoveSavedPost } from '../utils/confirmRemove';

export default function SavedScreen({ navigation }) {
  const [savedPosts, setSavedPosts] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadSavedPosts() {
        const data = await getSavedPosts();
        if (active) {
          setSavedPosts(data);
        }
      }

      loadSavedPosts();
      return () => {
        active = false;
      };
    }, [])
  );

  const handleRemove = (post) => {
    confirmRemoveSavedPost(post.title, async () => {
      const updated = await removeSavedPost(post.id);
      setSavedPosts(updated);
    });
  };

  const renderSavedItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => navigation.navigate('Detail', { post: item })}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>

      <View style={styles.cardFooter}>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="heart-outline" size={16} color="#EF4444" />
            <Text style={styles.metaText}>{item.reactions?.likes ?? 0}</Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="eye-outline" size={16} color="#64748B" />
            <Text style={styles.metaText}>{item.views ?? 0}</Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.removeButton,
            pressed && styles.removeButtonPressed,
          ]}
          onPress={() => handleRemove(item)}
        >
          <Ionicons name="trash-outline" size={15} color="#DC2626" />
          <Text style={styles.removeButtonText}>Çıkar</Text>
        </Pressable>
      </View>
    </Pressable>
  );

  if (savedPosts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="bookmark-outline" size={48} color="#94A3B8" />
        <Text style={styles.emptyTitle}>Henüz kaydedilmiş yazı yok</Text>
        <Text style={styles.emptySubtitle}>
          Yazı detayından beğendiğiniz yazıları kaydedebilirsiniz.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedPosts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderSavedItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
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
    marginBottom: 12,
    lineHeight: 22,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  removeButtonPressed: {
    opacity: 0.8,
  },
  removeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DC2626',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
});
