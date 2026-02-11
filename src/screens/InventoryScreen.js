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
import { Card, Button, Text, Dialog, Portal, TextInput, IconButton } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { productService } from '../services/api';
import { COLORS } from '../styles/theme';

const InventoryScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editDialogVisible, setEditDialogVisible] = useState(false);
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editLoading, setEditLoading] = useState(false);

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

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setEditPrice(product.salePrice?.toString() || '');
    setEditStock(product.stock?.toString() || '');
    setEditDialogVisible(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedProduct) return;

    const newPrice = parseFloat(editPrice);
    const newStock = parseInt(editStock);

    if (isNaN(newPrice) || newPrice < 0 || isNaN(newStock) || newStock < 0) {
      Alert.alert('Error', 'Valores inválidos');
      return;
    }

    setEditLoading(true);
    try {
      await productService.updateProduct(selectedProduct.id, {
        salePrice: newPrice,
        stock: newStock,
      });

      const updatedProducts = products.map(p =>
        p.id === selectedProduct.id
          ? { ...p, salePrice: newPrice, stock: newStock }
          : p
      );
      setProducts(updatedProducts);

      setEditDialogVisible(false);
      Alert.alert('Éxito', 'Producto actualizado correctamente');
    } catch (error) {
      console.error('Error updating product:', error);
      Alert.alert('Error', 'No se pudo actualizar el producto');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteProduct = (productId) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Eliminar este producto?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Eliminar',
          onPress: async () => {
            try {
              await productService.deleteProduct(productId);
              setProducts(products.filter(p => p.id !== productId));
              Alert.alert('Éxito', 'Producto eliminado');
            } catch (error) {
              console.error('Error deleting product:', error);
              Alert.alert('Error', 'No se pudo eliminar el producto');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const renderProductItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.productHeader}>
          {item.image && (
            <Image
              source={{ uri: item.image }}
              style={styles.productImage}
            />
          )}
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>Precio: ${item.salePrice}</Text>
            <Text style={[styles.productStock, item.stock > 0 && styles.stockOk]}>
              Stock: {item.stock}
            </Text>
          </View>
          <View style={styles.actions}>
            <IconButton
              icon="pencil"
              iconColor={COLORS.primary}
              size={20}
              onPress={() => handleEditProduct(item)}
            />
            <IconButton
              icon="trash-can"
              iconColor={COLORS.error}
              size={20}
              onPress={() => handleDeleteProduct(item.id)}
            />
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🏦</Text>
      <Text style={styles.emptyText}>No hay productos en inventario</Text>
      <Text style={styles.emptySubtext}>
        Crea tu primer producto en "Nueva Foto"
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
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={renderEmptyState}
      />

      <Portal>
        <Dialog
          visible={editDialogVisible}
          onDismiss={() => setEditDialogVisible(false)}
          style={styles.dialog}
        >
          <Dialog.Title style={styles.dialogTitle}>
            Editar: {selectedProduct?.name}
          </Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Precio de Venta"
              value={editPrice}
              onChangeText={setEditPrice}
              mode="outlined"
              keyboardType="decimal-pad"
              style={styles.input}
              editable={!editLoading}
            />
            <TextInput
              label="Stock"
              value={editStock}
              onChangeText={setEditStock}
              mode="outlined"
              keyboardType="number-pad"
              style={styles.input}
              editable={!editLoading}
            />
          </Dialog.Content>
          <Dialog.Actions style={styles.dialogActions}>
            <Button
              onPress={() => setEditDialogVisible(false)}
              disabled={editLoading}
            >
              Cancelar
            </Button>
            <Button
              mode="contained"
              onPress={handleSaveEdit}
              loading={editLoading}
              style={styles.saveButton}
            >
              Guardar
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
  card: {
    marginBottom: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
  },
  cardContent: {
    padding: 12,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: COLORS.border,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productStock: {
    fontSize: 14,
    color: COLORS.error,
    fontWeight: '600',
  },
  stockOk: {
    color: COLORS.success,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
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
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  input: {
    marginBottom: 15,
    backgroundColor: COLORS.background,
  },
  dialogActions: {
    justifyContent: 'flex-end',
    gap: 8,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
  },
});

export default InventoryScreen;
