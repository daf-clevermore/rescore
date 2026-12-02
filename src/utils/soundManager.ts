import { Howl } from 'howler';

// ============================================================
// Sound Manager — Howler.js dengan WAV Sintetis Ringan (Offline-Ready)
// ============================================================

function encodePcmToWavDataUri(samples: Float32Array, sampleRate: number): string {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, text: string) => {
    for (let index = 0; index < text.length; index += 1) {
      view.setUint8(offset + index, text.charCodeAt(index));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let index = 0; index < samples.length; index += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[index]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let index = 0; index < bytes.byteLength; index += 1) {
    binary += String.fromCharCode(bytes[index]);
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function createTickWav(): string {
  const sampleRate = 22050;
  const durationSec = 0.045;
  const length = Math.floor(sampleRate * durationSec);
  const samples = new Float32Array(length);

  for (let index = 0; index < length; index += 1) {
    const t = index / sampleRate;
    const envelope = Math.exp(-t * 85);
    samples[index] = Math.sin(2 * Math.PI * 680 * t) * envelope * 0.35;
  }
  return encodePcmToWavDataUri(samples, sampleRate);
}

function createUpsetChimeWav(): string {
  const sampleRate = 22050;
  const durationSec = 0.24;
  const length = Math.floor(sampleRate * durationSec);
  const samples = new Float32Array(length);

  for (let index = 0; index < length; index += 1) {
    const t = index / sampleRate;
    const freq = t < 0.09 ? 523.25 : 659.25; // C5 -> E5
    const localT = t < 0.09 ? t : t - 0.09;
    const envelope = Math.exp(-localT * 14);
    samples[index] =
      (Math.sin(2 * Math.PI * freq * t) * 0.7 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.15) *
      envelope *
      0.3;
  }
  return encodePcmToWavDataUri(samples, sampleRate);
}

function createWhistleWav(): string {
  const sampleRate = 22050;
  const durationSec = 0.55;
  const length = Math.floor(sampleRate * durationSec);
  const samples = new Float32Array(length);

  for (let index = 0; index < length; index += 1) {
    const t = index / sampleRate;
    const attack = Math.min(1, t / 0.03);
    const release = t > 0.42 ? Math.max(0, (durationSec - t) / 0.13) : 1;
    // Efek pea-whistle (modulasi frekuensi & amplitudo cepat)
    const trill = Math.sin(2 * Math.PI * 34 * t);
    const freq = 2650 + trill * 110;
    const ampMod = 0.8 + 0.2 * trill;
    samples[index] = Math.sin(2 * Math.PI * freq * t) * attack * release * ampMod * 0.24;
  }
  return encodePcmToWavDataUri(samples, sampleRate);
}

class SoundManager {
  private tickHowl: Howl | null = null;
  private upsetHowl: Howl | null = null;
  private whistleHowl: Howl | null = null;
  private enabled = true;

  private ensureInitialized() {
    if (typeof window === 'undefined') return;
    if (!this.tickHowl) {
      this.tickHowl = new Howl({ src: [createTickWav()], volume: 0.45 });
    }
    if (!this.upsetHowl) {
      this.upsetHowl = new Howl({ src: [createUpsetChimeWav()], volume: 0.45 });
    }
    if (!this.whistleHowl) {
      this.whistleHowl = new Howl({ src: [createWhistleWav()], volume: 0.4 });
    }
  }

  public setEnabled(nextEnabled: boolean) {
    this.enabled = nextEnabled;
  }

  public playTick() {
    if (!this.enabled) return;
    this.ensureInitialized();
    this.tickHowl?.play();
  }

  public playUpset() {
    if (!this.enabled) return;
    this.ensureInitialized();
    this.upsetHowl?.play();
  }

  public playWhistle() {
    if (!this.enabled) return;
    this.ensureInitialized();
    this.whistleHowl?.play();
  }
}

export const soundManager = new SoundManager();
