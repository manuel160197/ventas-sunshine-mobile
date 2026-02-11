import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { COLORS } from '../styles/theme';

const ProductImage = ({ uri, size = 'medium', style }) => {
  const sizeMap = {
    small: 60,
    medium: 120,
    large: 200,
  };

  const imageSize = sizeMap[size] || sizeMap.medium;

  return (
    <View style={[styles.container, { width: imageSize, height: imageSize }, style]}>
      <Image
        source={uri ? { uri } : require('../../assets/placeholder.png')}
        style={[styles.image, { width: imageSize, height: imageSize }]}
        onError={(error) => console.log('Imagen error:', error)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.border,
  },
  image: {
    resizeMode: 'cover',
  },
});

export default ProductImage;
