// Utilidades para la aplicación

export const formatCurrency = (value) => {
  return `$${parseFloat(value).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateProductForm = (name, price, stock) => {
  const errors = [];

  if (!name || name.trim().length === 0) {
    errors.push('El nombre del producto es requerido');
  }

  if (!price || isNaN(parseFloat(price)) || parseFloat(price) <= 0) {
    errors.push('El precio debe ser un número mayor a 0');
  }

  if (!stock || isNaN(parseInt(stock)) || parseInt(stock) < 0) {
    errors.push('El stock debe ser un número no negativo');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const getImageFileName = (uri) => {
  const parts = uri.split('/');
  return parts[parts.length - 1];
};

export const getImageFileType = (uri) => {
  const imageParts = uri.split('.');
  const fileType = imageParts[imageParts.length - 1];
  return fileType || 'jpg';
};

export const calculateTotalSales = (products) => {
  return products.reduce((total, product) => {
    return total + (product.salePrice * (product.stock || 0));
  }, 0);
};
