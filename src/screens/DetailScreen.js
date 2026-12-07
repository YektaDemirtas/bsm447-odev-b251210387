import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route }) {
  const post = route.params?.post;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Seçilen Yazı</Text>
      <Text style={styles.title}>{post ? post.title : 'Yazı bilgisi bulunamadı'}</Text>
      <Text style={styles.description}>
        Yazı içeriği, etiketler, okuma süresi ve kaydetme düğmesi burada gösterilecek.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 24,
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
});
