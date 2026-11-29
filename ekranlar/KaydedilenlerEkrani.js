import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir } from '../depolama';

export default function KaydedilenlerEkrani() {
  const [kayitlar, setKayitlar] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const yukle = async () => {
        setKayitlar(await kayitlariGetir());
      };
      yukle();
    }, [])
  );

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => item.key}
      renderItem={({ item }) => (
        <View style={styles.satir}>
          <Text style={styles.baslik}>{item.title}</Text>
          <Text style={styles.yazar}>
            {item.authors.length > 0 ? item.authors[0].name : 'Bilinmeyen yazar'}
          </Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  satir: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  baslik: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  yazar: {
    fontSize: 14,
    color: 'gray',
  },
});
