const BPM = 96;
const SIXTEENTH = 60 / BPM / 4;
const BARS = 4;
const STEPS = BARS * 16;

const ROOTS = [110, 87.31, 65.41, 98];
const PADS = [
  [220, 261.63, 329.63, 392],
  [174.61, 220, 261.63, 349.23],
  [130.81, 164.81, 196, 246.94],
  [98, 123.47, 146.83, 196],
];
const BELLS = [659.25, 783.99, 880, 659.25, 880, 1046.5, 783.99, 659.25];

function tone(
  ctx: AudioContext,
  dest: AudioNode,
  time: number,
  freq: number,
  dur: number,
  type: OscillatorType,
  gain: number,
  attack: number,
  cutoff: number,
) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(cutoff, time);
  amp.gain.setValueAtTime(0.0001, time);
  amp.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), time + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, time + dur);
  osc.connect(filter);
  filter.connect(amp);
  amp.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.03);
}

function makeNoise(ctx: AudioContext) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

export function createLounge() {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noise: AudioBuffer | null = null;
  let timer = 0;
  let next = 0;
  let step = 0;

  function hat(time: number, open: boolean) {
    if (!ctx || !master || !noise) return;
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const amp = ctx.createGain();
    src.buffer = noise;
    filter.type = "highpass";
    filter.frequency.value = open ? 5000 : 8000;
    const dur = open ? 0.09 : 0.028;
    amp.gain.setValueAtTime(open ? 0.018 : 0.01, time);
    amp.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(master);
    src.start(time);
    src.stop(time + dur + 0.01);
  }

  function schedule(index: number, time: number) {
    if (!ctx || !master) return;
    const bar = Math.floor(index / 16);
    const beat = index % 16;

    if (beat === 0) {
      PADS[bar].forEach((freq, voice) => {
        tone(ctx!, master!, time, freq * (1 + (voice - 1.5) * 0.004), SIXTEENTH * 18, "triangle", 0.028, 0.28, 900);
      });
    }

    if (beat === 0 || beat === 8) {
      const root = ROOTS[bar];
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(root * 1.01, time);
      osc.frequency.exponentialRampToValueAtTime(root, time + 0.18);
      amp.gain.setValueAtTime(0.0001, time);
      amp.gain.exponentialRampToValueAtTime(0.09, time + 0.03);
      amp.gain.exponentialRampToValueAtTime(0.0001, time + 0.42);
      osc.connect(amp);
      amp.connect(master);
      osc.start(time);
      osc.stop(time + 0.46);
    }

    if (beat === 0 || beat === 8) {
      const kick = ctx.createOscillator();
      const amp = ctx.createGain();
      kick.type = "sine";
      kick.frequency.setValueAtTime(150, time);
      kick.frequency.exponentialRampToValueAtTime(46, time + 0.09);
      amp.gain.setValueAtTime(0.16, time);
      amp.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
      kick.connect(amp);
      amp.connect(master);
      kick.start(time);
      kick.stop(time + 0.18);
    }

    if (beat === 4 || beat === 12) hat(time, true);
    else if (beat % 2 === 0) hat(time, false);

    if (beat === 0 || beat === 8) {
      tone(ctx, master, time, BELLS[bar * 2 + (beat === 8 ? 1 : 0)], 0.7, "sine", 0.04, 0.012, 4800);
    }

    if (beat === 8 && (bar === 0 || bar === 2)) {
      PADS[bar].forEach((freq) => {
        tone(ctx!, master!, time, freq * 2, 0.32, "sawtooth", 0.012, 0.015, 1800);
      });
    }
  }

  return {
    async start() {
      const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctx) {
        ctx = new AudioCtx();
        noise = makeNoise(ctx);
        master = ctx.createGain();
        master.gain.value = 0.0001;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -20;
        comp.knee.value = 10;
        comp.ratio.value = 2;
        comp.attack.value = 0.01;
        comp.release.value = 0.18;
        master.connect(comp);
        comp.connect(ctx.destination);
      }
      if (!ctx || !master) return;
      const audio = ctx;
      const bus = master;
      if (audio.state === "suspended") await audio.resume();
      bus.gain.cancelScheduledValues(audio.currentTime);
      bus.gain.setValueAtTime(Math.max(bus.gain.value, 0.0001), audio.currentTime);
      bus.gain.linearRampToValueAtTime(0.5, audio.currentTime + 0.45);
      if (!timer) {
        next = audio.currentTime + 0.06;
        timer = window.setInterval(() => {
          if (!ctx) return;
          while (next < ctx.currentTime + 0.14) {
            schedule(step, next);
            step = (step + 1) % STEPS;
            next += SIXTEENTH;
          }
        }, 25);
      }
    },
    stop() {
      if (timer) window.clearInterval(timer);
      timer = 0;
      if (!ctx || !master) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
    },
  };
}

export const lounge = createLounge();
