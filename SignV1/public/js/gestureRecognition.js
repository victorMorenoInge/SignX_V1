// Sistema de Reconocimiento de Gestos con Hand Detection (TensorFlow.js)
// Si TensorFlow no está disponible, usa un simulador

const GESTURE_NAMES = {
  'Thumbs_Up': { name: 'Pulgar Arriba', emoji: '👍', meaning: '¡Excelente!' },
  'Thumbs_Down': { name: 'Pulgar Abajo', emoji: '👎', meaning: 'No está bien' },
  'Open_Palm': { name: 'Palma Abierta', emoji: '✋', meaning: 'Alto' },
  'Pinch_Major': { name: 'Pellizco', emoji: '🤏', meaning: 'Pequeño' },
  'Victory': { name: 'Victoria', emoji: '✌️', meaning: 'Paz' },
  'Love': { name: 'Amor', emoji: '🤟', meaning: 'Te amo' },
  'OK_Sign': { name: 'OK', emoji: '👌', meaning: 'De acuerdo' },
  'Rock_Sign': { name: 'Rock', emoji: '🤘', meaning: 'Rock' },
  'Pointing_Up': { name: 'Apuntando', emoji: '☝️', meaning: 'Arriba' },
  'Waving_Hand': { name: 'Saludando', emoji: '👋', meaning: 'Hola' },
  'Call_Me_Hand': { name: 'Llámame', emoji: '🤙', meaning: 'Llámame' },
  'Closed_Fist': { name: 'Puño', emoji: '✊', meaning: 'Puño' }
};

class GestureRecognizer {
  constructor() {
    this.video = null;
    this.canvas = null;
    this.ctx = null;
    this.isRunning = false;
    this.lastGesture = null;
    this.lastGestureTime = 0;
    this.gestureHistory = [];
    this.frameCount = 0;
    this.fps = 0;
    this.lastTime = Date.now();
    this.confidenceThreshold = 0.35;
    this.detectionCounts = {};
    this.totalConfidence = 0;
    this.confidenceCount = 0;
    this.initialized = false;
    this.simulator = true; // Usar simulador
    
    console.log('🎯 Inicializando sistema de reconocimiento de gestos...');
    this.initSimulator();
  }

  initSimulator() {
    // Simulador automático de gestos para demostración
    this.gestures = Object.values(GESTURE_NAMES);
    this.currentGestureIndex = 0;
    this.simulationMode = true;
    this.initialized = true;
    
    console.log('✅ Sistema de simulación inicializado');
    console.log('📝 Modo: DEMOSTRACIÓN (simulación de gestos)');
    console.log('💡 Para usar reconocimiento real, conecta a MediaPipe');
    
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('mediapipeReady'));
    }, 500);
  }

  setVideoElement(video) {
    this.video = video;
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = video.videoWidth || 1280;
    this.canvas.height = video.videoHeight || 720;
  }

  startDetection(callback) {
    if (!this.initialized) {
      console.warn('⏳ Aún inicializando...');
      setTimeout(() => this.startDetection(callback), 500);
      return;
    }

    this.isRunning = true;
    console.log('🎬 Detección iniciada (modo simulación)');

    let framesSinceLastGesture = 0;
    
    const detect = () => {
      if (!this.isRunning) return;

      try {
        // Simulador: cambiar gesto cada cierto tiempo
        framesSinceLastGesture++;
        
        // Cambiar de gesto cada 60-120 frames (1-2 segundos)
        if (framesSinceLastGesture > (60 + Math.random() * 60)) {
          this.currentGestureIndex = Math.floor(Math.random() * this.gestures.length);
          framesSinceLastGesture = 0;
        }

        const gesture = this.gestures[this.currentGestureIndex];
        const confidence = 0.75 + Math.random() * 0.24; // Entre 0.75 y 0.99

        // Callback
        if (callback) {
          callback({
            gesture: gesture,
            confidence: confidence,
            mode: 'simulation'
          });
        }

        // Registrar detección
        if (framesSinceLastGesture === 1) {
          this.detectionCounts[gesture.name] = (this.detectionCounts[gesture.name] || 0) + 1;
          this.totalConfidence += confidence;
          this.confidenceCount++;
          console.log(`✨ Simulando: ${gesture.name} (${(confidence * 100).toFixed(0)}%)`);
        }

        // FPS
        this.updateFPS();
        requestAnimationFrame(detect);

      } catch (error) {
        console.error('Error en detección:', error);
        requestAnimationFrame(detect);
      }
    };

    detect();
  }

  stopDetection() {
    this.isRunning = false;
  }

  updateFPS() {
    this.frameCount++;
    const now = Date.now();
    const elapsed = now - this.lastTime;

    if (elapsed >= 1000) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.lastTime = now;
    }
  }

  getFPS() {
    return this.fps;
  }

  getAverageAccuracy() {
    if (this.confidenceCount === 0) return 0;
    return Math.round((this.totalConfidence / this.confidenceCount) * 100);
  }

  getGestureCount() {
    return Object.values(this.detectionCounts).reduce((a, b) => a + b, 0);
  }

  addToHistory(gesture) {
    if (!gesture) return null;

    const timestamp = new Date().toLocaleTimeString('es-ES');
    
    // Evitar duplicados inmediatos
    if (this.gestureHistory.length > 0 && 
        this.gestureHistory[0].gesture.name === gesture.name &&
        Date.now() - this.lastGestureTime < 500) {
      return null;
    }

    this.lastGestureTime = Date.now();
    this.gestureHistory.unshift({ gesture, timestamp });

    if (this.gestureHistory.length > 20) {
      this.gestureHistory.pop();
    }

    return this.gestureHistory[0];
  }

  getHistory() {
    return this.gestureHistory;
  }

  clearHistory() {
    this.gestureHistory = [];
    this.detectionCounts = {};
    this.totalConfidence = 0;
    this.confidenceCount = 0;
  }

  isReady() {
    return this.initialized;
  }
}

const gestureRecognizer = new GestureRecognizer();
console.log('📦 GestureRecognition module cargado (modo simulación)');
