// Script de prueba para la API
const axios = require('axios');

const API_URL = 'http://localhost:3000';

async function probarAPI() {
  console.log('🧪 Probando API de Precios Venezuela...\n');

  try {
    // 1. Probar endpoint principal
    console.log('1️⃣ Probando endpoint principal...');
    const home = await axios.get(API_URL);
    console.log('✅ Respuesta:', home.data.mensaje);
    console.log('');

    // 2. Probar búsqueda general
    console.log('2️⃣ Probando búsqueda: aspirina...');
    const busqueda = await axios.get(`${API_URL}/api/buscar?q=aspirina`);
    console.log(`✅ Encontrados: ${busqueda.data.total} productos`);
    if (busqueda.data.resultados.length > 0) {
      const primer = busqueda.data.resultados[0];
      console.log(`   Ejemplo: ${primer.nombre} - ${primer.precio} ${primer.moneda}`);
    }
    console.log('');

    // 3. Probar búsqueda con categoría
    console.log('3️⃣ Probando búsqueda con categoría: arroz (alimentos)...');
    const alimentos = await axios.get(`${API_URL}/api/buscar?q=arroz&categoria=alimentos`);
    console.log(`✅ Encontrados: ${alimentos.data.total} productos en alimentos`);
    console.log('');

    // 4. Probar categorías
    console.log('4️⃣ Probando endpoint de categorías...');
    const categorias = await axios.get(`${API_URL}/api/categorias`);
    console.log('✅ Categorías disponibles:', categorias.data.categorias.length);
    console.log('');

    // 5. Probar salud
    console.log('5️⃣ Probando endpoint de salud...');
    const salud = await axios.get(`${API_URL}/api/salud`);
    console.log('✅ Estado:', salud.data.estado);
    console.log('   Cache keys:', salud.data.cache_keys);
    console.log('');

    console.log('✨ ¡Todas las pruebas pasaron exitosamente!');
    console.log('\n📱 Ahora puedes integrar la API con tu app de Vibecode');
    console.log(`   URL de la API: ${API_URL}`);

  } catch (error) {
    console.error('❌ Error en las pruebas:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('\n⚠️  Asegúrate de que el servidor esté corriendo:');
      console.error('   npm start');
    }
  }
}

// Ejecutar pruebas
probarAPI();
