const express = require('express');
const cors = require('cors');
const NodeCache = require('node-cache');
const scrapers = require('./scrapers');

const app = express();
const cache = new NodeCache({ stdTTL: 3600 }); // Cache por 1 hora

// Middleware
app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Comparación de Precios Venezuela',
    version: '1.0.0',
    endpoints: {
      buscar: '/api/buscar?q=producto&categoria=alimentos',
      categorias: '/api/categorias',
      salud: '/api/salud'
    }
  });
});

// Endpoint principal de búsqueda
app.get('/api/buscar', async (req, res) => {
  try {
    const { q, categoria } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Debes proporcionar un término de búsqueda (q)' });
    }

    // Verificar cache
    const cacheKey = `${categoria || 'all'}_${q}`;
    const cachedData = cache.get(cacheKey);
    
    if (cachedData) {
      return res.json({
        origen: 'cache',
        resultados: cachedData
      });
    }

    // Buscar en diferentes fuentes
    let resultados = [];
    
    if (!categoria || categoria === 'medicamentos') {
      const medicamentos = await scrapers.buscarMedicamentos(q);
      resultados = [...resultados, ...medicamentos];
    }
    
    if (!categoria || categoria === 'alimentos') {
      const alimentos = await scrapers.buscarAlimentos(q);
      resultados = [...resultados, ...alimentos];
    }
    
    if (!categoria || categoria === 'skincare') {
      const skincare = await scrapers.buscarSkincare(q);
      resultados = [...resultados, ...skincare];
    }
    
    if (!categoria || categoria === 'electrodomesticos') {
      const electro = await scrapers.buscarElectrodomesticos(q);
      resultados = [...resultados, ...electro];
    }

    // Si no hay categoría específica, buscar en MercadoLibre general
    if (!categoria) {
      const general = await scrapers.buscarMercadoLibre(q);
      resultados = [...resultados, ...general];
    }

    // Guardar en cache
    cache.set(cacheKey, resultados);

    res.json({
      origen: 'scraping',
      total: resultados.length,
      resultados: resultados
    });

  } catch (error) {
    console.error('Error en búsqueda:', error);
    res.status(500).json({ error: 'Error al buscar productos', detalle: error.message });
  }
});

// Endpoint de categorías disponibles
app.get('/api/categorias', (req, res) => {
  res.json({
    categorias: [
      { id: 'medicamentos', nombre: 'Medicamentos y Salud' },
      { id: 'alimentos', nombre: 'Alimentos y Bebidas' },
      { id: 'skincare', nombre: 'Cuidado Personal y Skincare' },
      { id: 'electrodomesticos', nombre: 'Electrodomésticos' },
      { id: 'general', nombre: 'Búsqueda General' }
    ]
  });
});

// Endpoint de salud de la API
app.get('/api/salud', (req, res) => {
  res.json({
    estado: 'activo',
    cache_keys: cache.keys().length,
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 API corriendo en http://localhost:${PORT}`);
  console.log(`📊 Endpoints disponibles:`);
  console.log(`   GET /api/buscar?q=aspirina&categoria=medicamentos`);
  console.log(`   GET /api/categorias`);
  console.log(`   GET /api/salud`);
});
