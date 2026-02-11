import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  ActivityIndicator,
  Image,
  ListViewBase,
} from 'react-native';
import { Card, Button, Text, Dialog, Portal, TextInput } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { productService, salesService } from '../services/api';
import { COLORS } from '../styles/theme';

const SalesScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [saleQuantity, setSaleQuantity] = useState('1');
  const [dialogVisible, setDialogVisible] = useState(false);
  const [saleLoading, setSaleLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (error) {
      console.error('Error loading products:', error);
      Alert.alert('Error', 'No se pudieron cargar los productos');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (error) {
      console.error('Error refreshing products:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleProductPress = (product) => {
    if (product.stock > 0) {
      setSelectedProduct(product);
      setSaleQuantity('1');
      setDialogVisible(true);
    } else {
      Alert.alert('Sin Stock', 'Este producto no tiene stock disponible');
    }
  };

  const handleConfirmSale = async () => {
    if (!selectedProduct || !saleQuantity) return;

    const quantity = parseInt(saleQuantity);
    if (isNaN(quantity) || quantity <= 0 || quantity > selectedProduct.stock) {
      Alert.alert('Error', 'Cantidad inválida o superior al stock disponible');
      return;
    }

    setSaleLoading(true);
    try {
      await salesService.recordSale(selectedProduct.id, quantity);
      
      // Update local product list
      const updatedProducts = products.map(p =>
        p.id === selectedProduct.id
          ? { ...p, stock: p.stock - quantity }
          : p
      );
      setProducts(updatedProducts);

      setDialogVisible(false);
      Alert.alert('Éxito', `Venta registrada: ${quantity} unidad(es) de ${selectedProduct.name}`);
    } catch (error) {
      console.error('Error recording sale:', error);
      Alert.alert('Error', 'No se pudo registrar la venta');
    } finally {
      setSaleLoading(false);
    }
  };

  const renderProductItem = ({ item }) => (
    <Card
      style={[
        styles.card,
        item.stock === 0 && styles.outOfStockCard,
      ]}
      onPress={() => handleProductPress(item)}
    >
      <Card.Content style={styles.cardContent}>
        {item.image && (
          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
          />
        )}
        <Text style={styles.productName}>{item.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${item.salePrice}</Text>
          <Text style={[styles.stock, item.stock === 0 && styles.noStock]}>
            Stock: {item.stock}
          </Text>
        </View>
        <Button
          mode="contained"
          onPress={() => handleProductPress(item)}
          style={[styles.button, item.stock === 0 && styles.disabledButton]}
          disabled={item.stock === 0}
          labelStyle={{ fontSize: 12 }}
        >
          {item.stock > 0 ? 'Vender' : 'Sin Stock'}
        </Button>
      </Card.Content>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📦</Text>
      <Text style={styles.emptyText}>No hay productos disponibles</Text>
      <Text style={styles.emptySubtext}>
        Crea un producto en la pestaña "Nueva Foto"
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centeredContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={renderEmptyState}
      />

      <Portal>
        <Dialog
          visible={dialogVisible}
          onDismiss={() => setDialogVisible(false)}
          style={styles.dialog}
        >
          <Dialog.Title style={styles.dialogTitle}>
            Confirmar Venta
          </Dialog.Title>
          <Dialog.Content>
            <Text style={styles.dialogProductName}>
              {selectedProduct?.name}
            </Text>
            <Text style={styles.dialogPrice}>
              ${selectedProduct?.salePrice}
            </Text>
            <Text style={styles.dialogStock}>
              Stock disponible: {selectedProduct?.stock}
            </Text>
            <TextInput
              label="Cantidad"
              value={saleQuantity}
              onChangeText={setSaleQuantity}
              mode="outlined"
              keyboardType="number-pad"
              style={styles.quantityInput}
              editable={!saleLoading}
            />
          </Dialog.Content>
          <Dialog.Actions style={styles.dialogActions}>
            <Button
              onPress={() => setDialogVisible(false)}
              disabled={saleLoading}
            >
              Cancelar
            </Button>
            <Button
              mode="contained"
              onPress={handleConfirmSale}
              loading={saleLoading}
              style={styles.confirmButton}
            >
              Vender
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 12,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  card: {
    flex: 0.48,
    marginHorizontal: 2,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
  },
  outOfStockCard: {
    opacity: 0.6,
  },
  cardContent: {
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: COLORS.border,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  priceRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  stock: {
    fontSize: 12,
    color: COLORS.lightText,
  },
  noStock: {
    color: COLORS.error,
    fontWeight: 'bold',
  },
  button: {
    paddingVertical: 2,
    width: '100%',
    backgroundColor: COLORS.primary,
  },
  disabledButton: {
    backgroundColor: COLORS.lightText,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.lightText,
    textAlign: 'center',
  },
  dialog: {
    backgroundColor: COLORS.surface,
  },
  dialogTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  dialogProductName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  dialogPrice: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  dialogStock: {
    fontSize: 14,
    color: COLORS.lightText,
    marginBottom: 16,
  },
  quantityInput: {
    backgroundColor: COLORS.background,
  },
  dialogActions: {
    justifyContent: 'flex-end',
    gap: 8,
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
  },
});

export default SalesScreen;
