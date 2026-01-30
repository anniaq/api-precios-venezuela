# 🇻🇪 API de Comparación de Precios - Venezuela

API REST para comparar precios de productos en Venezuela, con scraping de múltiples fuentes.

## 🚀 Características

- ✅ Búsqueda de precios en tiempo real
- ✅ Múltiples categorías: medicamentos, alimentos, skincare, electrodomésticos
- ✅ Sistema de caché (1 hora) para optimizar requests
- ✅ Precios en USD y Bolívares
- ✅ Fácil de integrar con apps móviles

## 📦 Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor
npm start

# Para desarrollo (con auto-reload)
npm run dev
```

La API estará disponible en: `http://localhost:3000`

## 🔌 Endpoints

### 1. Búsqueda General
```
GET /api/buscar?q=aspirina
GET /api/buscar?q=arroz&categoria=alimentos
GET /api/buscar?q=crema&categoria=skincare
```

**Parámetros:**
- `q` (requerido): término de búsqueda
- `categoria` (opcional): medicamentos, alimentos, skincare, electrodomesticos

**Respuesta:**
```json
{
  "origen": "scraping",
  "total": 15,
  "resultados": [
    {
      "nombre": "Aspirina 500mg x100",
      "precio": 8.50,
      "moneda": "USD",
      "tienda": "MercadoLibre",
      "link": "https://...",
      "imagen": "https://...",
      "categoria": "medicamentos"
    }
  ]
}
```

### 2. Ver Categorías
```
GET /api/categorias
```

### 3. Salud de la API
```
GET /api/salud
```

## 📱 Integración con Vibecode

### Ejemplo de uso en React/React Native:

```javascript
import { useState, useEffect } from 'react';

function BuscadorPrecios() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  const buscarProductos = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://TU-SERVIDOR:3000/api/buscar?q=${busqueda}&categoria=medicamentos`
      );
      const data = await response.json();
      setProductos(data.resultados);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input 
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar producto..."
      />
      <button onClick={buscarProductos}>
        Buscar
      </button>
      
      {loading && <p>Cargando...</p>}
      
      {productos.map((producto, index) => (
        <div key={index}>
          <h3>{producto.nombre}</h3>
          <p>Precio: {producto.precio} {producto.moneda}</p>
          <p>Tienda: {producto.tienda}</p>
        </div>
      ))}
    </div>
  );
}
```

## 🌐 Despliegue

### Opción 1: Render.com (GRATIS)
1. Crea cuenta en render.com
2. Conecta tu repositorio GitHub
3. Configura:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Deploy!

### Opción 2: Railway.app (GRATIS)
1. Crea cuenta en railway.app
2. "New Project" → "Deploy from GitHub"
3. Selecciona tu repo
4. Railway detecta Node.js automáticamente

### Opción 3: Vercel (GRATIS)
1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Sigue instrucciones

## ⚠️ Consideraciones Importantes

1. **Términos de Servicio**: El web scraping puede violar los términos de servicio de algunos sitios. Usa esta API de manera responsable y considera contactar a los sitios para permisos formales.

2. **Rate Limiting**: El sistema tiene caché de 1 hora. No hagas más de 10-15 requests por minuto para evitar bloqueos.

3. **Datos en Tiempo Real**: Los precios se obtienen en tiempo real, pueden variar ligeramente.

4. **Disponibilidad**: Si un sitio cambia su estructura HTML, el scraper puede fallar. Mantén actualizado.

## 🔧 Personalización

Para agregar más fuentes de datos, edita `scrapers.js`:

```javascript
async function buscarTuTienda(query) {
  // Tu lógica de scraping aquí
  return productos;
}
```

## 📞 Soporte

Para problemas o sugerencias, revisa la documentación o contacta al desarrollador.

## 📄 Licencia

MIT License - Úsalo libremente
