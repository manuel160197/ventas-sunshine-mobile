import { MD3LightTheme } from 'react-native-paper';

const customTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#FF8C00', // Naranja para botones principales
    secondary: '#FFD700', // Amarillo cálido para acentos
    background: '#FAFAFA', // Blanco/gris muy claro
    surface: '#FFFFFF',
    error: '#B3261E',
    accent: '#FFD700',
  },
};

export const COLORS = {
  primary: '#FF8C00',
  secondary: '#FFD700',
  background: '#FAFAFA',
  surface: '#FFFFFF',
  text: '#1F1F1F',
  lightText: '#757575',
  border: '#E0E0E0',
  success: '#4CAF50',
  error: '#B3261E',
};

export default customTheme;
