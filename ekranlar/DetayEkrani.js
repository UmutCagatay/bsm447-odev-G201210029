import { useEffect, useState } from 'react';
import { Button, Share, StyleSheet, Text, View } from 'react-native';
import { kayitlariGetir, kayitlariYaz } from '../depolama';

export default function DetayEkrani({ route }) {
  const { kitap } = route.params;
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    const kontrolEt = async () => {
      const kayitlar = await kayitlariGetir();
      setKayitli(kayitlar.some((k) => k.key === kitap.key));
    };
    kontrolEt();
  }, []);

  const kaydetVeyaCikar = async () => {
    const kayitlar = await kayitlariGetir();
    if (kayitli) {
      await kayitlariYaz(kayitlar.filter((k) => k.key !== kitap.key));
    } else {
      await kayitlariYaz([...kayitlar, kitap]);
    }
    setKayitli(!kayitli);
  };

  const paylas = () => {
    Share.share({
      message: `${kitap.title}\nhttps://openlibrary.org${kitap.key}`,
    });
  };

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>{kitap.title}</Text>
      <Text style={styles.yazar}>
        {kitap.authors.length > 0 ? kitap.authors[0].name : 'Bilinmeyen yazar'}
      </Text>

      <Text style={styles.bilgi}>İlk yayın yılı: {kitap.first_publish_year}</Text>
      <Text style={styles.bilgi}>Baskı sayısı: {kitap.edition_count}</Text>
      <Text style={styles.bilgi}>
        Konular: {kitap.subject.slice(0, 5).join(', ')}
      </Text>

      <Button
        title={kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        onPress={kaydetVeyaCikar}
      />
      <View style={styles.bosluk} />
      <Button title="Paylaş" onPress={paylas} />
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
  bosluk: {
    height: 8,
  },
  bilgi: {
    fontSize: 15,
    marginBottom: 8,
  },
});
