# Ventas Sunshine - Mobile App

Aplicación móvil para la gestión de ventas Sunshine. Construido con Expo y React Native.

## Requisitos

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app (iOS/Android)
- Emulador Android o acceso a dispositivo real

## Setup Inicial

```bash
# Instalar dependencias
npm install

# Copiar configuración de ambiente
cp src/constants/config.example.js src/constants/config.js

# Actualizar API_URL en src/constants/config.js
# Usar IP local del servidor backend: http://192.168.1.X:5000

# Iniciar en desarrollo
npm start
```

Luego:
- **Android**: Presiona `a` para abrir en emulador o escanea QR
- **iOS**: Presiona `i` para abrir en simulador o escanea QR
- **Web**: Presiona `w` para abrir en navegador

## Scripts Disponibles

- `npm start` - Inicia servidor de desarrollo
- `npm run android` - Abre directamente en Android
- `npm run ios` - Abre directamente en iOS
- `npm run web` - Abre en navegador
- `npm run eject` - Expone configuración (no reversible)

## Estructura

```
src/
├── components/       # Componentes reutilizables
│   ├── LoadingScreen.js
│   ├── ProductImage.js
│   └── ...
├── constants/        # Configuración
│   ├── config.js
│   └── ...
├── navigation/       # Navegación
│   ├── BottomTabNavigator.js
│   └── ...
├── screens/          # Pantallas principales
│   ├── CameraScreen.js
│   ├── InventoryScreen.js
│   └── SalesScreen.js
├── services/         # Servicios API
│   ├── api.js
│   └── ...
├── styles/           # Estilos y tema
│   ├── theme.js
│   └── ...
├── utils/            # Funciones utilitarias
│   ├── helpers.js
│   └── ...
├── App.js            # Componente raíz
└── index.js          # Punto de entrada
```

## Características

- ✅ Pantalla de cámara para fotos de productos
- ✅ Gestión de inventario
- ✅ Punto de venta (sales)
- ✅ Navegación por tabs
- ✅ Integración con API REST

## Configuración del API

La URL del backend debe ser accesible desde el dispositivo/emulador:

### Para desarrollo local:
```js
// Android Emulator
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api

// iOS Simulator  
EXPO_PUBLIC_API_URL=http://localhost:5000/api

// Dispositivo real
EXPO_PUBLIC_API_URL=http://192.168.1.X:5000/api
```

### Para producción:
```js
EXPO_PUBLIC_API_URL=https://api.example.com/api
```

## Desarrollo

- **Framework**: React Native 0.73
- **Herramientas**: Expo
- **Navegación**: React Navigation
- **UI Components**: React Native Paper
- **HTTP Client**: Axios
- **Cámara**: expo-camera
- **Iconos**: React Native Vector Icons

## Build para iOS

```bash
# Requiere macOS
eas build --platform ios
```

## Build para Android

```bash
# Usar EAS (recomendado)
eas build --platform android

# O localmente (requiere Android Studio)
npm run eject
cd android
./gradlew build
```

## Troubleshooting

**No se conecta al backend**
- Verificar que la URL en src/constants/config.js es accesible
- Para emulador Android: usar `http://10.0.2.2:5000/api`
- Para dispositivo real: usar IP local `http://192.168.1.X:5000/api`

**Error: Expo CLI no encontrado**
```bash
npm install -g expo-cli
```

**Error: Permisos de cámara**
- Asegurar que app tiene permisos de cámara en settings del dispositivo

**No puedo escanear QR**
- Asegurate que Expo Go está instalado
- Verifica que el dispositivo está en la misma red WiFi

**Cambios no se reflejan**
```bash
# Limpiar cache
npm start -- --clear
# O presionar 'c' en la terminal de Expo
```

## Deployment

### Expo EAS

```bash
# Login
eas login

# Build para producción
eas build --platform all --auto-submit

# Preview
eas update
```

## Licencia

MIT

## Recursos

- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)
