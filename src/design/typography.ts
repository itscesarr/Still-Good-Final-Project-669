import { Gelasio_400Regular } from '@expo-google-fonts/gelasio/400Regular';
import { Gelasio_400Regular_Italic } from '@expo-google-fonts/gelasio/400Regular_Italic';
import { Platform, type TextStyle } from 'react-native';

const isAndroid = Platform.OS === 'android';
const regular = 'Gelasio-Regular';
const italic = 'Gelasio-Italic';

export const displayFonts = isAndroid ? {
  [regular]: Gelasio_400Regular,
  [italic]: Gelasio_400Regular_Italic,
} : {};

export const serif = isAndroid ? regular : 'Georgia';

export const italicSerif: TextStyle = isAndroid
  ? { fontFamily: italic }
  : { fontFamily: serif, fontStyle: 'italic' };
