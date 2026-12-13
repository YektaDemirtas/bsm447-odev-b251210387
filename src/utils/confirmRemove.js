import { Alert } from 'react-native';

export function confirmRemoveSavedPost(postTitle, onConfirm) {
  const message = postTitle
    ? `"${postTitle}" yazısını kaydedilenlerden çıkarmak istediğinize emin misiniz?`
    : 'Bu yazıyı kaydedilenlerden çıkarmak istediğinize emin misiniz?';

  Alert.alert('Emin misiniz?', message, [
    {
      text: 'Vazgeç',
      style: 'cancel',
    },
    {
      text: 'Çıkar',
      style: 'destructive',
      onPress: onConfirm,
    },
  ]);
}
