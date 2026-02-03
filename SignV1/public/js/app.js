const video = document.getElementById('video');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const clearBtn = document.getElementById('clearBtn');
const currentGestureEl = document.getElementById('currentGesture');
const confidenceEl = document.getElementById('confidence');
const historyBox = document.getElementById('historyBox');
const fpsEl = document.getElementById('fps');
const gestureCountEl = document.getElementById('gestureCount');
const avgAccuracyEl = document.getElementById('avgAccuracy');
const overlay = document.getElementById('overlay');

let stream = null;
let updateStatsInterval = null;

// Cuando MediaPipe esté listo
document.addEventListener('mediapipeReady', () => {
  console.log('🎉 Sistema listo');
  overlay.textContent = '📝 MODO SIMULACIÓN: Demostración de gestos\n\nHaz clic en "Iniciar Cámara" para comenzar';
  startBtn.disabled = false;
});

async function startCamera() {
  try {
    if (!gestureRecognizer.isReady()) {
      alert('Sistema aún se está inicializando...');
      return;
    }

    startBtn.disabled = true;
    overlay.textContent = '🔐 Solicitando cámara...';

    stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
      audio: false
    });

    video.srcObject = stream;

    video.onloadedmetadata = () => {
      console.log('✅ Cámara lista');
      gestureRecognizer.setVideoElement(video);
      gestureRecognizer.startDetection(onGestureDetected);

      if (updateStatsInterval) clearInterval(updateStatsInterval);
      updateStatsInterval = setInterval(() => {
        fpsEl.textContent = gestureRecognizer.getFPS();
        gestureCountEl.textContent = gestureRecognizer.getGestureCount();
        avgAccuracyEl.textContent = gestureRecognizer.getAverageAccuracy() + '%';
      }, 500);

      startBtn.disabled = true;
      stopBtn.disabled = false;
      clearBtn.disabled = false;
      currentGestureEl.textContent = '👀 Cargando gestos...';
      confidenceEl.textContent = 'Modo: Simulación (demostración)';
      overlay.textContent = '';
    };

  } catch (error) {
    console.error('Error:', error);
    startBtn.disabled = false;
    overlay.textContent = `❌ ${error.message}`;
    if (error.name === 'NotAllowedError') {
      alert('Debes permitir acceso a la cámara');
    } else if (error.name === 'NotFoundError') {
      alert('No se encontró cámara');
    }
  }
}

function stopCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
  gestureRecognizer.stopDetection();
  if (updateStatsInterval) clearInterval(updateStatsInterval);

  startBtn.disabled = false;
  stopBtn.disabled = true;
  currentGestureEl.textContent = '⏹️ Detenido';
  confidenceEl.textContent = '';
  overlay.textContent = '';
}

function onGestureDetected(result) {
  if (result.gesture && result.confidence > 0.35) {
    const g = result.gesture;
    currentGestureEl.textContent = `${g.emoji} ${g.name}`;
    confidenceEl.textContent = `${(result.confidence * 100).toFixed(0)}% | "${g.meaning}"`;

    const item = gestureRecognizer.addToHistory(g);
    if (item) updateHistoryUI();
  }
}

function updateHistoryUI() {
  const history = gestureRecognizer.getHistory();
  if (history.length === 0) {
    historyBox.innerHTML = '<p class="empty-state">Sin traducciones</p>';
    return;
  }

  historyBox.innerHTML = history.map(item => `
    <div class="history-item">
      <div>
        <span class="history-item-text">${item.gesture.emoji} ${item.gesture.name}</span>
        <p style="font-size: 0.85em; color: #666; margin-top: 3px;">"${item.gesture.meaning}"</p>
      </div>
      <span class="history-item-time">${item.timestamp}</span>
    </div>
  `).join('');
}

function clearHistory() {
  gestureRecognizer.clearHistory();
  historyBox.innerHTML = '<p class="empty-state">Sin traducciones</p>';
  gestureCountEl.textContent = '0';
  avgAccuracyEl.textContent = '0%';
  console.log('🗑️ Historial limpiado');
}

startBtn.addEventListener('click', startCamera);
stopBtn.addEventListener('click', stopCamera);
clearBtn.addEventListener('click', clearHistory);

window.addEventListener('beforeunload', () => {
  if (stream) stream.getTracks().forEach(track => track.stop());
  gestureRecognizer.stopDetection();
});

if (!navigator.mediaDevices?.getUserMedia) {
  startBtn.disabled = true;
  overlay.textContent = '❌ Tu navegador no soporta cámara';
}

console.log('✅ App lista - Modo SIMULACIÓN');
