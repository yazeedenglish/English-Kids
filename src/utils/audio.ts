// Zero-API audio engine:
// - Web Audio API for playful SFX (respects `muted` toggle)
// - Web Speech API for clear English pronunciation (NEVER muted by the SFX mute button!)
// - Locks to "Samantha" on iOS devices; prioritizes high-quality child/natural voices elsewhere.

let audioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

function pickBestEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;

  // On iOS devices, strictly lock to Samantha (best clarity & natural tone on iOS)
  if (isIOSDevice()) {
    const samantha =
      voices.find((v) => v.name.toLowerCase() === 'samantha') ||
      voices.find((v) => v.name.toLowerCase().includes('samantha'));
    if (samantha) return samantha;
  }

  // On Windows / Chrome / Edge / macOS / Android:
  // Prioritize natural child-friendly / neural voices over robotic default voices.
  // Note: "Microsoft Ana Online (Natural)" is a genuine young child voice in Edge/Windows!
  const preferredMatchers: ((v: SpeechSynthesisVoice) => boolean)[] = [
    (v) => /microsoft ana/i.test(v.name), // Young child neural voice
    (v) => /google us english/i.test(v.name),
    (v) => /microsoft aria.*natural/i.test(v.name),
    (v) => /microsoft jenny.*natural/i.test(v.name),
    (v) => /microsoft emma.*natural/i.test(v.name),
    (v) => /natural/i.test(v.name) && v.lang.toLowerCase().startsWith('en-us'),
    (v) => /samantha/i.test(v.name),
    (v) => /karen|moira|tessa|ava|allison|siri/i.test(v.name) && v.lang.toLowerCase().startsWith('en'),
    (v) => /google uk english female/i.test(v.name),
    (v) => /microsoft zira/i.test(v.name),
    (v) => v.lang.toLowerCase() === 'en-us',
    (v) => v.lang.toLowerCase().startsWith('en'),
  ];

  for (const match of preferredMatchers) {
    const found = voices.find(match);
    if (found) return found;
  }

  return undefined;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playPopSound(muted = false): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playDiscoverSound(muted = false): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const start = now + i * 0.075;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playCelebrationSound(muted = false): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const start = now + i * 0.11;
      const duration = i === fanfare.length - 1 ? 0.55 : 0.2;

      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    });
  } catch {
    // Ignore audio errors
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/**
 * Always speaks English pronunciation clearly (NOT affected by the SFX mute button).
 */
export function speakText(
  text: string,
  options: {
    rate?: number;
    pitch?: number;
  } = {}
): void {
  const { rate = 0.88, pitch = 1.1 } = options;
  if (!isSpeechSupported()) return;

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;

    const voices = loadVoices();
    const chosen = pickBestEnglishVoice(voices);
    if (chosen) {
      utterance.voice = chosen;
      // Keep natural pitch for Samantha / Neural voices; gently brighten others for kids
      utterance.pitch = /samantha|natural|ana/i.test(chosen.name) ? 1.04 : pitch;
    } else {
      utterance.pitch = pitch;
    }

    synth.speak(utterance);
  } catch {
    // Gracefully ignore speech synthesis errors
  }
}
