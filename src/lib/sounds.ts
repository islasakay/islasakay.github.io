const playBeep = (frequency: number, duration: number, volume: number = 0.3) => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    gainNode.gain.value = volume;

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    console.log('Audio not supported:', error);
  }
};

export const playNotificationSound = (type: 'success' | 'error' | 'info' = 'info') => {
  switch (type) {
    case 'success':
      playBeep(523.25, 0.1, 0.3); // C5
      setTimeout(() => playBeep(659.25, 0.15, 0.3), 100); // E5
      break;
      
    case 'error':
      playBeep(200, 0.15, 0.4); // Low warning tone
      setTimeout(() => playBeep(180, 0.15, 0.4), 150); // Lower warning tone
      break;
      
    default:
      playBeep(440, 0.1, 0.2); // A4 - soft notification
  }
};

export const playSuccessSound = () => playNotificationSound('success');
export const playErrorSound = () => playNotificationSound('error');
export const playInfoSound = () => playNotificationSound('info');
