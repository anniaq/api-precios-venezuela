const axios = require('axios');
const cheerio = require('cheerio');

// Función helper para limpiar precios
function limpiarPrecio(precioTexto) {
  if (!precioTexto) return null;
  
  // Remover todo excepto números, puntos y comas
  const limpio = precioTexto.replace(/[^0-9.,]/g, '');
  
  // Convertir a número (asumiendo formato venezolano: 1.234,56)
  const numero = parseFloat(limpio.replace(/\./g, '').replace(',', '.'));
  
  return isNaN(numero) ? null : numero;
}

// Función helper para detectar moneda
function detectarMoneda(texto) {
  if (texto.includes('$') || texto.includes('USD')) return 'USD';
  if (texto.includes('Bs') || texto.includes('BsS')) return 'BS';
  return 'USD'; // Default
}

// Scraper de MercadoLibre Venezuela
async function buscarMercadoLibre(query, categoria = '') {
  try {
    const url = `https://listado.mercadolibre.com.ve/${encodeURIComponent(query)}${categoria}`;
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const productos = [];

    $('.ui-search-layout__item').each((i, elemento) => {
      if (i >= 20) return false; // Limitar a 20 resultados

      const titulo = $(elemento).find('.ui-search-item__title').text().trim();
      const precioTexto = $(elemento).find('.andes-money-amount__fraction').first().text().trim();
      const monedaSimbolo = $(elemento).find('.andes-money-amount__currency-symbol').first().text().trim();
      const link = $(elemento).find('.ui-search-link').attr('href');
      const imagen = $(elemento).find('.ui-search-result-image__element').attr('src');

      if (titulo && precioTexto) {
        productos.push({
          nombre: titulo,
          precio: limpiarPrecio(precioTexto),
          moneda: detectarMoneda(monedaSimbolo + precioTexto),
          tienda: 'MercadoLibre',
          link: link,
          imagen: imagen,
          categoria: 'general'
        });
      }
    });

    return productos;
  } catch (error) {
    console.error('Error scraping MercadoLibre:', error.message);
    return [];
  }
}

// Scraper especializado en medicamentos
async function buscarMedicamentos(query) {
  // MercadoLibre categoría salud
  const productosMeli = await buscarMercadoLibre(query, '/salud');
  
  // Marcar como medicamentos
  return productosMeli.map(p => ({
    ...p,
    categoria: 'medicamentos'
  }));
}

// Scraper especializado en alimentos
async function buscarAlimentos(query) {
  const productosMeli = await buscarMercadoLibre(query, '/alimentos-bebidas');
  
  return productosMeli.map(p => ({
    ...p,
    categoria: 'alimentos'
  }));
}

// Scraper especializado en skincare
async function buscarSkincare(query) {
  const productosMeli = await buscarMercadoLibre(query, '/belleza-cuidado-personal');
  
  return productosMeli.map(p => ({
    ...p,
    categoria: 'skincare'
  }));
}

// Scraper especializado en electrodomésticos
async function buscarElectrodomesticos(query) {
  const productosMeli = await buscarMercadoLibre(query, '/electrodomesticos');
  
  return productosMeli.map(p => ({
    ...p,
    categoria: 'electrodomesticos'
  }));
}

// Función para ordenar por precio
function ordenarPorPrecio(productos, orden = 'asc') {
  return productos.sort((a, b) => {
    if (!a.precio) return 1;
    if (!b.precio) return -1;
    return orden === 'asc' ? a.precio - b.precio : b.precio - a.precio;
  });
}

module.exports = {
  buscarMercadoLibre,
  buscarMedicamentos,
  buscarAlimentos,
  buscarSkincare,
  buscarElectrodomesticos,
  ordenarPorPrecio
};
