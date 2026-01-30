// EJEMPLO DE CLIENTE PARA VIBECODE
// Copia este código en tu app de Vibecode

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, ActivityIndicator } from 'react-native';

// IMPORTANTE: Reemplaza esta URL con la URL de tu API desplegada
const API_URL = 'https://tu-api.render.com'; // O la URL que te dé Render/Railway/Vercel

export default function ComparadorPrecios() {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const categorias = [
    { id: '', nombre: 'Todos' },
    { id: 'medicamentos', nombre: 'Medicamentos' },
    { id: 'alimentos', nombre: 'Alimentos' },
    { id: 'skincare', nombre: 'Skincare' },
    { id: 'electrodomesticos', nombre: 'Electro' }
  ];

  const buscarProductos = async () => {
    if (!busqueda.trim()) {
      setError('Escribe algo para buscar');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const url = `${API_URL}/api/buscar?q=${encodeURIComponent(busqueda)}${categoria ? `&categoria=${categoria}` : ''}`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.resultados && data.resultados.length > 0) {
        // Ordenar por precio
        const ordenados = data.resultados.sort((a, b) => (a.precio || 999999) - (b.precio || 999999));
        setProductos(ordenados);
      } else {
        setProductos([]);
        setError('No se encontraron productos');
      }
    } catch (err) {
      setError('Error al buscar. Verifica tu conexión.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderProducto = ({ item }) => (
    <View style={styles.productoCard}>
      {item.imagen && (
        <Image 
          source={{ uri: item.imagen }} 
          style={styles.productoImagen}
          resizeMode="contain"
        />
      )}
      <View style={styles.productoInfo}>
        <Text style={styles.productoNombre} numberOfLines={2}>
          {item.nombre}
        </Text>
        <Text style={styles.productoPrecio}>
          {item.precio ? `${item.precio.toFixed(2)} ${item.moneda}` : 'Precio no disponible'}
        </Text>
        <Text style={styles.productoTienda}>{item.tienda}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🇻🇪 Comparador de Precios</Text>
      
      {/* Búsqueda */}
      <TextInput
        style={styles.input}
        placeholder="¿Qué estás buscando?"
        value={busqueda}
        onChangeText={setBusqueda}
        onSubmitEditing={buscarProductos}
      />

      {/* Categorías */}
      <View style={styles.categorias}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoriaBtn,
              categoria === cat.id && styles.categoriaBtnActiva
            ]}
            onPress={() => setCategoria(cat.id)}
          >
            <Text style={[
              styles.categoriaTexto,
              categoria === cat.id && styles.categoriaTextoActivo
            ]}>
              {cat.nombre}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botón buscar */}
      <TouchableOpacity 
        style={styles.btnBuscar}
        onPress={buscarProductos}
        disabled={loading}
      >
        <Text style={styles.btnBuscarTexto}>
          {loading ? 'Buscando...' : 'Buscar'}
        </Text>
      </TouchableOpacity>

      {/* Loading */}
      {loading && <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />}

      {/* Error */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTexto}>{error}</Text>
        </View>
      )}

      {/* Resultados */}
      {productos.length > 0 && (
        <View style={styles.resultadosHeader}>
          <Text style={styles.resultadosTexto}>
            {productos.length} productos encontrados
          </Text>
        </View>
      )}

      <FlatList
        data={productos}
        renderItem={renderProducto}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          !loading && !error ? (
            <Text style={styles.emptyText}>
              Busca un producto para comparar precios
            </Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 12,
  },
  categorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  categoriaBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoriaBtnActiva: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoriaTexto: {
    fontSize: 12,
    color: '#666',
  },
  categoriaTextoActivo: {
    color: 'white',
    fontWeight: '600',
  },
  btnBuscar: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  btnBuscarTexto: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loader: {
    marginVertical: 20,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  errorTexto: {
    color: '#c62828',
    textAlign: 'center',
  },
  resultadosHeader: {
    marginBottom: 12,
  },
  resultadosTexto: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  lista: {
    paddingBottom: 20,
  },
  productoCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productoImagen: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  productoInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  productoNombre: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  productoPrecio: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  productoTienda: {
    fontSize: 12,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
  },
});
