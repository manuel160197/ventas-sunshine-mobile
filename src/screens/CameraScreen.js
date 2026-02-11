import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Button, TextInput, Text } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

import { productService } from '../services/api';
import { COLORS } from '../styles/theme';

const CameraScreen = ({ navigation }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraVisible, setCameraVisible] = useState(false);
  const [photoUri, setPhotoUri] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [productName, setProductName] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [initialStock, setInitialStock] = useState('');

  const cameraRef = useRef(null);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });
      setPhotoUri(photo.uri);
      setCameraVisible(false);
      setShowForm(true);
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'No se pudo tomar la foto');
    }
  };

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setShowForm(true);
    }
  };

  const handleSaveProduct = async () => {
    if (!productName.trim() || !salePrice.trim() || !initialStock.trim()) {
      Alert.alert('Validación', 'Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', productName);
      formData.append('salePrice', parseFloat(salePrice));
      formData.append('stock', parseInt(initialStock));

      if (photoUri) {
        const uriParts = photoUri.split('.');
        const fileType = uriParts[uriParts.length - 1];

        formData.append('image', {
          uri: photoUri,
          name: `product-${Date.now()}.${fileType}`,
          type: `image/${fileType}`,
        });
      }

      const response = await productService.createProduct(formData);
      
      Alert.alert('Éxito', 'Producto creado correctamente', [
        {
          text: 'OK',
          onPress: () => {
            // Reset form
            setProductName('');
            setSalePrice('');
            setInitialStock('');
            setPhotoUri(null);
            setShowForm(false);
            
            // Navigate to inventory to see new product
            navigation.navigate('Inventory');
          },
        },
      ]);
    } catch (error) {
      console.error('Error saving product:', error);
      Alert.alert('Error', 'No se pudo guardar el producto. Verifica tu conexión.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPhotoUri(null);
    setShowForm(false);
    setProductName('');
    setSalePrice('');
    setInitialStock('');
  };

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Se necesiza permiso para acceder a la cámara</Text>
      </SafeAreaView>
    );
  }

  if (cameraVisible && permission.granted) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
        />
        <View style={styles.cameraButtonContainer}>
          <Button
            mode="contained"
            onPress={handleTakePhoto}
            style={styles.captureButton}
            labelStyle={styles.buttonLabel}
          >
            Capturar
          </Button>
          <Button
            mode="outlined"
            onPress={() => setCameraVisible(false)}
            style={styles.cancelButton}
            labelStyle={{ color: COLORS.primary }}
          >
            Cancelar
          </Button>
        </View>
      </View>
    );
  }

  if (showForm && photoUri) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Información del Producto</Text>

          <Image
            source={{ uri: photoUri }}
            style={styles.productImage}
          />

          <TextInput
            label="Nombre del Producto"
            value={productName}
            onChangeText={setProductName}
            mode="outlined"
            style={styles.input}
            editable={!loading}
          />

          <TextInput
            label="Precio de Venta"
            value={salePrice}
            onChangeText={setSalePrice}
            mode="outlined"
            keyboardType="decimal-pad"
            style={styles.input}
            editable={!loading}
          />

          <TextInput
            label="Stock Inicial"
            value={initialStock}
            onChangeText={setInitialStock}
            mode="outlined"
            keyboardType="number-pad"
            style={styles.input}
            editable={!loading}
          />

          <View style={styles.buttonGroup}>
            <Button
              mode="contained"
              onPress={handleSaveProduct}
              style={styles.saveButton}
              labelStyle={styles.buttonLabel}
              loading={loading}
            >
              Guardar Producto
            </Button>
            <Button
              mode="outlined"
              onPress={handleReset}
              style={styles.resetButton}
              labelStyle={{ color: COLORS.primary }}
              disabled={loading}
            >
              Cancelar
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Crear Nuevo Producto</Text>
        <Text style={styles.subtitle}>
          Toma una foto del producto o selecciona una del galería
        </Text>

        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📸</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            mode="contained"
            onPress={() => setCameraVisible(true)}
            style={styles.button}
            labelStyle={styles.buttonLabel}
            icon="camera"
          >
            Tomar Foto
          </Button>

          <Button
            mode="outlined"
            onPress={handlePickImage}
            style={[styles.button, styles.outlineButton]}
            labelStyle={{ color: COLORS.primary }}
            icon="image"
          >
            Galería
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.lightText,
    marginBottom: 30,
    textAlign: 'center',
  },
  iconContainer: {
    marginBottom: 30,
  },
  icon: {
    fontSize: 80,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  button: {
    paddingVertical: 8,
    backgroundColor: COLORS.primary,
  },
  outlineButton: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  cameraButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    gap: 12,
    paddingHorizontal: 20,
  },
  captureButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  cancelButton: {
    flex: 1,
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  productImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: COLORS.border,
  },
  input: {
    marginBottom: 15,
    backgroundColor: COLORS.surface,
  },
  buttonGroup: {
    gap: 12,
    marginTop: 20,
  },
  saveButton: {
    paddingVertical: 8,
    backgroundColor: COLORS.primary,
  },
  resetButton: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.error,
    textAlign: 'center',
  },
});

export default CameraScreen;
