// audioUtils.js
export const playKeyboardClick = (audioCtx) => {
  if (!audioCtx || audioCtx.state === 'suspended') return;

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  // 'square' or 'sawtooth' gives that sharp mechanical click
  oscillator.type = 'square'; 
  
  // High frequency for a "tick" sound
  oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.01);

  gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // Very low volume
  gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.01);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.01);
};