# 🤟 Traductor de Gestos en Tiempo Real

Aplicación web que traduce gestos de mano a texto en tiempo real utilizando **MediaPipe** y **Node.js**. La detección se ejecuta completamente en el navegador para máxima eficiencia.

## 🚀 Características

- ✅ Detección de gestos en **tiempo real**
- ✅ Ejecución completamente en el **navegador** (sin latencia de servidor)
- ✅ Soporte para múltiples gestos (pulgar arriba, paz, amor, etc.)
- ✅ Historial de traducciones
- ✅ Estadísticas en vivo (FPS, precisión)
- ✅ Interfaz moderna y responsiva
- ✅ GPU acelerada con WebGL

## 📋 Requisitos

- Node.js 14+
- Navegador moderno con soporte WebRTC
- Cámara web

## 🔧 Instalación

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar el servidor
```bash
npm start
```

### 3. Abrir en el navegador
```
http://localhost:3001
```

## 📁 Estructura del Proyecto

```
├── public/                     # Archivos frontend
│   ├── index.html             # Página principal
│   ├── css/
│   │   └── styles.css         # Estilos optimizados
│   └── js/
│       ├── app.js             # Lógica principal
│       └── gestureRecognition.js  # Wrapper de MediaPipe
├── src/
│   └── server.js              # Servidor Express
├── package.json               # Dependencias
└── README.md
```

## 🎯 Gestos Soportados

| Gesto | Emoji | Significado |
|-------|-------|-------------|
| Thumbs Up | 👍 | ¡Excelente! |
| Thumbs Down | 👎 | No está bien |
| Open Palm | ✋ | Alto / Detente |
| Pinch | 🤏 | Pequeño |
| Victory | ✌️ | Victoria / Paz |
| Love | 🤟 | Te amo |
| OK Sign | 👌 | De acuerdo |
| Rock | 🤘 | Rock and Roll |
| Waving | 👋 | Hola / Adiós |
| Call Me | 🤙 | Llámame |
| Fist | ✊ | Puño |

## ⚙️ Optimizaciones de Rendimiento

### Frontend
- **WebGL GPU Acelerada**: MediaPipe utiliza GPU para procesamiento rápido
- **RequestAnimationFrame**: Detección sincronizada con pantalla (60 FPS)
- **Carga Lazy**: Scripts cargados desde CDN con cache
- **Codificación Eficiente**: Detección sin almacenamiento de frames

### Backend
- **Express Ligero**: Servidor mínimo solo para servir archivos
- **CORS Habilitado**: Permitir requests de múltiples orígenes
- **Compresión**: Respuestas comprimidas automáticamente

### Red
- **CDN MediaPipe**: Modelos cargados desde CDN (caché del navegador)
- **Modelo Comprimido**: float16 (más pequeño y rápido)
- **Sin Streaming Video**: Procesamiento local, sin envío de video

## 🔐 Privacidad

✅ **Toda la detección ocurre localmente en tu navegador**
- No se envía video a servidores
- No se almacenan datos
- Funciona incluso sin conexión a internet (después de cargar)

## 🛠️ Desarrollo

### Scripts disponibles

```bash
npm start      # Iniciar servidor de desarrollo
npm run dev    # Mismo que start
```

### Añadir nuevos gestos

Editar `public/js/gestureRecognition.js`:

```javascript
const GESTURES = {
  'MI_GESTO': { 
    name: 'Nombre del gesto', 
    emoji: '🤟', 
    meaning: 'Significado' 
  }
};
```

## 📊 Monitoreo

La aplicación muestra en tiempo real:
- **FPS**: Fotogramas por segundo de detección
- **Gestos Detectados**: Conteo total
- **Precisión Promedio**: Confianza media de las detecciones

## 🐛 Solución de Problemas

### La cámara no funciona
- Verifica que hayas dado permisos de cámara
- Intenta en otro navegador
- Recarga la página

### Bajo FPS
- Cierra otras pestañas
- Reduce resolución de cámara
- Prueba en un dispositivo más potente

### Gestos no se detectan
- Asegúrate de tener buena iluminación
- Mantén la mano dentro del frame
- Intenta gestos más claros

## 📈 Mejoras Futuras

- [ ] Soporte para múltiples lenguajes de signos
- [ ] Grabación de sesiones
- [ ] Modelo personalizado con aprendizaje
- [ ] Soporte para poses corporales
- [ ] Exportar historial a PDF

## 📝 Licencia

MIT

## 👥 Autor

[victorMorenoInge](https://github.com/victorMorenoInge)

---

**Made with ❤️ using Hand Detection & Node.js**
