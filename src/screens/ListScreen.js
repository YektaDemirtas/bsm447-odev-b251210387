import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ListScreen({ navigation }) {
  const openSampleDetail = () => {
    navigation.navigate('Detail', {
      post: {
        id: 0,
        title: 'Örnek Blog Yazısı',
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>History Yazıları</Text>
      <Text style={styles.description}>
        DummyJSON API verileri ve arama kutusu bir sonraki adımda eklenecek.
      </Text>

      <Pressable style={styles.button} onPress={openSampleDetail}>
        <Text style={styles.buttonText}>Detay Ekranını Test Et</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
