import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getReadingStats } from '../utils/readingTime';
import { confirmRemoveSavedPost } from '../utils/confirmRemove';
import {
  isPostSaved,
  removeSavedPost,
  savePost,
} from '../storage/savedPostsStorage';

export default function DetailScreen({ navigation, route }) {
  const post = route.params?.post;
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function checkSaved() {
        if (!post) {
          return;
        }
        const exists = await isPostSaved(post.id);
        if (active) {
          setSaved(exists);
        }
      }

      checkSaved();
      return () => {
        active = false;
      };
    }, [post])
  );

  const handleTagPress = (tag) => {
    navigation.navigate('MainTabs', {
      screen: 'List',
      params: { tag },
    });
  };

  const handleToggleSave = async () => {
    if (!post || saving) {
      return;
    }

    if (saved) {
      confirmRemoveSavedPost(post.title, async () => {
        try {
          setSaving(true);
          await removeSavedPost(post.id);
          setSaved(false);
        } finally {
          setSaving(false);
        }
      });
      return;
    }

    try {
      setSaving(true);
      await savePost(post);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  if (!post) {
    return (
      <View style={styles.centered}>
        <Ionicons name="document-text-outline" size={40} color="#94A3B8" />
        <Text style={styles.emptyText}>Yazı bilgisi bulunamadı.</Text>
      </View>
    );
  }

  const tags = Array.isArray(post.tags) ? post.tags : [];
  const { wordCount, minutes } = getReadingStats(post.body);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>{post.title}</Text>

      <View style={styles.readingBadge}>
        <Ionicons name="time-outline" size={16} color="#2563EB" />
        <Text style={styles.readingBadgeText}>
          {minutes} dk okuma · {wordCount} kelime
        </Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Ionicons name="heart-outline" size={18} color="#EF4444" />
          <Text style={styles.statValue}>{post.reactions?.likes ?? 0}</Text>
          <Text style={styles.statLabel}>Beğeni</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Ionicons name="thumbs-down-outline" size={18} color="#F97316" />
          <Text style={styles.statValue}>{post.reactions?.dislikes ?? 0}</Text>
          <Text style={styles.statLabel}>Beğenmeme</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Ionicons name="eye-outline" size={18} color="#64748B" />
          <Text style={styles.statValue}>{post.views ?? 0}</Text>
          <Text style={styles.statLabel}>Görüntülenme</Text>
        </View>
      </View>

      {tags.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Etiketler (dokunarak ilgili yazıları listele)
          </Text>
          <View style={styles.tagsContainer}>
            {tags.map((tag) => (
              <Pressable
                key={tag}
                style={({ pressed }) => [
                  styles.tagChip,
                  pressed && styles.tagChipPressed,
                ]}
                onPress={() => handleTagPress(tag)}
              >
                <Text style={styles.tagChipText}>#{tag}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      <View style={styles.bodyCard}>
        <Text style={styles.bodyText}>{post.body}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          saved ? styles.removeButton : styles.addButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleToggleSave}
        disabled={saving}
      >
        <Ionicons
          name={saved ? 'bookmark' : 'bookmark-outline'}
          size={18}
          color={saved ? '#DC2626' : '#FFFFFF'}
        />
        <Text
          style={[
            styles.saveButtonText,
            saved ? styles.removeButtonText : styles.addButtonText,
          ]}
        >
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 32,
    gap: 16,
  },
  centered: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 30,
  },
  readingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 6,
  },
  readingBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E2E8F0',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  tagChipPressed: {
    backgroundColor: '#BAE6FD',
  },
  tagChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0369A1',
  },
  bodyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  bodyText: {
    fontSize: 16,
    color: '#1E293B',
    lineHeight: 26,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  addButton: {
    backgroundColor: '#2563EB',
  },
  removeButton: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  addButtonText: {
    color: '#FFFFFF',
  },
  removeButtonText: {
    color: '#DC2626',
  },
});
