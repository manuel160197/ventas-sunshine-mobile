// Constantes de la aplicación
export const API_CONFIG = {
  // Usa esto para cambiar entre entornos
  ENDPOINTS: {
    LOCAL: 'http://localhost:3000/api',
    ANDROID_EMULATOR: 'http://10.0.2.2:3000/api',
    IOS_SIMULATOR: 'http://localhost:3000/api',
  },
};

export const PLACEHOLDERS = {
  PRODUCT_IMAGE: 'https://via.placeholder.com/200?text=Sin+Imagen',
};

export const MESSAGE = {
  SUCCESS: {
    PRODUCT_CREATED: 'Producto creado exitosamente',
    SALE_RECORDED: 'Venta registrada',
    PRODUCT_UPDATED: 'Producto actualizado',
    PRODUCT_DELETED: 'Producto eliminado',
  },
  ERROR: {
    API_CONNECTION: 'Error de conexión con la API',
    INVALID_INPUT: 'Datos inválidos',
    NETWORK_ERROR: 'Error de red',
    PERMISSION_DENIED: 'Permiso denegado',
  },
};
