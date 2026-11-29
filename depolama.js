import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenKitaplar';

export async function kayitlariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

export async function kayitlariYaz(kitaplar) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(kitaplar));
}
