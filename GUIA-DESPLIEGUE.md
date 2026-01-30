# 🚀 Guía de Despliegue - Paso a Paso

## Opción Recomendada: Render.com (100% GRATIS)

### 📋 Requisitos previos
- Cuenta en GitHub (gratis)
- Cuenta en Render.com (gratis)

### 🔧 Paso 1: Subir código a GitHub

1. Ve a https://github.com y crea una cuenta si no tienes
2. Crea un nuevo repositorio:
   - Click en "+" arriba a la derecha → "New repository"
   - Nombre: `api-precios-venezuela`
   - Visibilidad: Public
   - Click "Create repository"

3. Sube tu código:
   ```bash
   # En la carpeta de tu proyecto
   git init
   git add .
   git commit -m "API de precios Venezuela"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/api-precios-venezuela.git
   git push -u origin main
   ```

### 🌐 Paso 2: Desplegar en Render

1. Ve a https://render.com y crea una cuenta (usa tu cuenta de GitHub)

2. Una vez dentro, click en "New +" → "Web Service"

3. Conecta tu repositorio:
   - Autoriza a Render para acceder a GitHub
   - Selecciona el repositorio `api-precios-venezuela`

4. Configura el servicio:
   - **Name**: api-precios-venezuela
   - **Region**: Oregon (US West) o el más cercano
   - **Branch**: main
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Click "Create Web Service"

6. Espera 3-5 minutos mientras Render despliega tu API

7. Una vez desplegado, verás tu URL, algo como:
   ```
   https://api-precios-venezuela.onrender.com
   ```

### ✅ Paso 3: Probar tu API desplegada

Abre tu navegador y visita:
```
https://TU-URL.onrender.com/api/buscar?q=aspirina
```

Deberías ver resultados de productos!

### 📱 Paso 4: Conectar con Vibecode

1. Abre tu app en Vibecode

2. Encuentra donde tienes los datos mock

3. Reemplaza con tu nueva API:
   ```javascript
   // Antes (mock):
   const productos = [{ nombre: "Producto", precio: 10 }];

   // Después (API real):
   const [productos, setProductos] = useState([]);
   
   useEffect(() => {
     fetch('https://TU-URL.onrender.com/api/buscar?q=aspirina')
       .then(res => res.json())
       .then(data => setProductos(data.resultados))
       .catch(err => console.error(err));
   }, []);
   ```

4. O mejor aún, usa el componente completo que te incluí en `ejemplo-cliente-vibecode.jsx`

### 🎯 Paso 5: Probar en tu iPhone

1. En Vibecode, genera el preview/QR de tu app
2. Escanea con tu iPhone
3. ¡Ahora verás precios reales de Venezuela! 🇻🇪

---

## ⚡ Alternativa Rápida: Railway.app

Si prefieres Railway (también gratis):

1. Ve a https://railway.app
2. Login con GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Selecciona tu repositorio
5. Railway detecta automáticamente que es Node.js
6. ¡Desplegado en 2 minutos!

---

## 🔍 Solución de Problemas

### "Cannot GET /"
✅ Asegúrate de usar `/api/buscar?q=producto` no solo `/`

### "Service Unavailable"
✅ Render puede tardar 30-60 segundos en iniciar después de inactividad (plan gratuito)

### "No se encontraron productos"
✅ Los scrapers dependen de la estructura de MercadoLibre. Si cambian su sitio, puede fallar.

### "CORS error"
✅ La API ya tiene CORS habilitado. Si persiste, verifica que estás usando HTTPS.

---

## 💡 Consejos

1. **Primera request lenta**: En el plan gratuito de Render, si la API no se usa por 15 minutos, se "duerme". La primera request puede tardar 30-60 segundos. Las siguientes serán rápidas.

2. **Límites del plan gratuito**:
   - 750 horas/mes (suficiente para desarrollo)
   - La app se duerme después de 15 minutos de inactividad
   - Ancho de banda: 100 GB/mes

3. **Mejorar velocidad**: Usa el sistema de caché que ya está implementado

4. **Actualizaciones**: Cada vez que hagas push a GitHub, Render re-despliega automáticamente

---

## 📞 ¿Necesitas ayuda?

Si algo no funciona:
1. Revisa los logs en Render Dashboard
2. Verifica que el repositorio tiene todos los archivos
3. Asegúrate de que package.json está correcto

¡Buena suerte con tu app! 🚀
