import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const API_URL =
  'https://openlibrary.org/subjects/science_fiction.json?limit=30';

export default function ListeEkrani({ navigation }) {
  const [kitaplar, setKitaplar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [arama, setArama] = useState('');

  const kitaplariYukle = async () => {
    setYukleniyor(true);
    try {
      const response = await fetch(API_URL);
      const json = await response.json();
      setKitaplar(json.works);
    } catch (e) {
      console.log(e);
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    kitaplariYukle();
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.ortala}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const filtrelenmisKitaplar = kitaplar.filter((kitap) =>
    kitap.title.toLowerCase().includes(arama.toLowerCase()),
  );

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Kitap ara..."
        placeholderTextColor="gray"
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={filtrelenmisKitaplar}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Pressable
            style={styles.satir}
            onPress={() => navigation.navigate('Detay', { kitap: item })}
          >
            {item.cover_id ? (
              <Image
                source={{
                  uri: `https://covers.openlibrary.org/b/id/${item.cover_id}-M.jpg`,
                }}
                style={styles.kapak}
              />
            ) : (
              <View style={[styles.kapak, styles.kapakYok]}>
                <Text style={styles.kapakYokYazi}>Kapak yok</Text>
              </View>
            )}

            <View style={styles.yazilar}>
              <Text style={styles.baslik}>{item.title}</Text>
              <Text style={styles.yazar}>
                {item.authors.length > 0
                  ? item.authors[0].name
                  : 'Bilinmeyen yazar'}
              </Text>
              {item.first_publish_year < 1950 && (
                <Text style={styles.rozet}>Klasik</Text>
              )}
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  aramaKutusu: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: 'white',
    color: 'black',
  },
  ortala: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  satir: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  kapak: {
    width: 50,
    height: 75,
    marginRight: 12,
  },
  kapakYok: {
    backgroundColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kapakYokYazi: {
    fontSize: 10,
    color: 'gray',
  },
  yazilar: {
    flex: 1,
  },
  baslik: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  yazar: {
    fontSize: 14,
    color: 'gray',
  },
  rozet: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'goldenrod',
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
