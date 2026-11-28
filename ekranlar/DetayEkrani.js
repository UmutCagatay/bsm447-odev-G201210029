import { StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani({ route }) {
  const { kitap } = route.params;

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>{kitap.title}</Text>
      <Text style={styles.yazar}>
        {kitap.authors.length > 0 ? kitap.authors[0].name : 'Bilinmeyen yazar'}
      </Text>

      <Text style={styles.bilgi}>
        İlk yayın yılı: {kitap.first_publish_year}
      </Text>
      <Text style={styles.bilgi}>Baskı sayısı: {kitap.edition_count}</Text>
      <Text style={styles.bilgi}>
        Konular: {kitap.subject.slice(0, 5).join(', ')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    padding: 16,
  },
  baslik: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  yazar: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 16,
  },
  bilgi: {
    fontSize: 15,
    marginBottom: 8,
  },
});
