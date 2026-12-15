import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CloudRain,
  Compass,
  Copy,
  Cpu,
  Crosshair,
  Dices,
  DoorOpen,
  Download,
  Eye,
  Feather,
  Flame,
  Flower2,
  Footprints,
  Gauge,
  Grid3x3,
  Heart,
  Leaf,
  Moon,
  Palette,
  RotateCcw,
  Shuffle,
  Smile,
  Sparkles,
  Swords,
  TrainFront,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Waves,
  Zap,
} from "lucide-react";
import {
  QUESTIONS,
  QUIZ_STORAGE_KEY,
  SOULS,
  SOULS_META,
  TOTAL_POINTS,
  buildPlaylist,
  rankSouls,
  readEdits,
  soulCode,
  tally,
  toEdits,
  ui,
  type Answers,
  type IconName,
  type Lang,
  type Question,
  type QuestionEdit,
  type SoulId,
} from "@/lib/quiz";
import { lounge } from "@/lib/lounge-loop";

const ICONS: Record<IconName, LucideIcon> = {
  flower: Flower2,
  zap: Zap,
  moon: Moon,
  compass: Compass,
  leaf: Leaf,
  swords: Swords,
  cpu: Cpu,
  sparkles: Sparkles,
  "cloud-rain": CloudRain,
  building: Building2,
  door: DoorOpen,
  eye: Eye,
  flame: Flame,
  users: Users,
  dices: Dices,
  book: BookOpen,
  train: TrainFront,
  trophy: Trophy,
  footprints: Footprints,
  palette: Palette,
  feather: Feather,
  gauge: Gauge,
  grid: Grid3x3,
  shuffle: Shuffle,
  smile: Smile,
  crosshair: Crosshair,
  heart: Heart,
  waves: Waves,
};

type Phase = "cover" | "quiz" | "result" | "edit";

const PASS_SRC: Record<SoulId, string> = {
  electric: "/passes/electric.png",
  fiery: "/passes/fiery.png",
  calm: "/passes/calm.png",
  chaos: "/passes/chaos.png",
};

const PASS_FILE: Record<SoulId, string> = {
  electric: "X11-Electric-Focus-Pass.png",
  fiery: "X11-Fiery-Energy-Pass.png",
  calm: "X11-Calm-Flow-Pass.png",
  chaos: "X11-Chaotic-Spark-Pass.png",
};

const AURORA_VS = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

const AURORA_FS = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;

float silk(float y, float center, float width) {
  float d = y - center;
  float ww = max(width * width, 0.00001);
  float core = exp(-(d * d) / ww);
  float veil = exp(-(d * d) / (ww * 7.0));
  return core * 0.62 + veil * 0.38;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float x = uv.x;
  float t = mod(uTime, 16.0);
  float w = 6.2831853 / 16.0;
  float a = t * w;
  float b = a * 2.0;

  float y0 = 0.27 + sin(x * 6.3 - b) * 0.095 + sin(x * 2.8 - a) * 0.04;
  float y1 = 0.27 + sin(x * 6.3 - b + 2.55) * 0.09 + sin(x * 2.8 + a + 1.2) * 0.035;
  float y2 = 0.26 + sin(x * 4.6 - a + 1.0) * 0.075 + sin(x * 6.3 - b + 4.0) * 0.03;
  float y3 = 0.28 + sin(x * 6.3 - b + 0.75) * 0.08;

  float r0 = silk(uv.y, y0, 0.032);
  float r1 = silk(uv.y, y1, 0.026);
  float r2 = silk(uv.y, y2, 0.022);
  float r3 = silk(uv.y, y3, 0.014);

  vec3 col = uB * r0 * 0.9
    + uB * r1 * 0.5
    + uA * r2 * 0.75
    + (uB * 0.7 + vec3(1.0) * 0.3) * r3 * 0.65;
  col += uC * r3 * r0 * 0.15;

  float cover = r0 * 0.55 + r1 * 0.38 + r2 * 0.42 + r3 * 0.28;
  cover = cover / (1.0 + cover * 0.45);
  float mask = smoothstep(0.0, 0.05, uv.y) * smoothstep(0.55, 0.38, uv.y);
  float alpha = min(0.68, cover) * mask;
  gl_FragColor = vec4(min(col, vec3(1.0)) * alpha, alpha);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = Number.parseInt(full, 16);
  if (!Number.isFinite(n) || full.length !== 6) return [1, 1, 1];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function NeonWaves() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, AURORA_VS);
    const fs = compile(gl.FRAGMENT_SHADER, AURORA_FS);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uA = gl.getUniformLocation(program, "uA");
    const uB = gl.getUniformLocation(program, "uB");
    const uC = gl.getUniformLocation(program, "uC");
    const styles = getComputedStyle(document.documentElement);
    const [c0, c1, c2] = ["--color-primary", "--color-accent", "--color-yellow"].map((name, i) =>
      hexToRgb(styles.getPropertyValue(name) || ["#ff01fb", "#02a9ea", "#faff00"][i]),
    );
    gl.uniform3f(uA, c0[0], c0[1], c0[2]);
    gl.uniform3f(uB, c1[0], c1[1], c1[2]);
    gl.uniform3f(uC, c2[0], c2[1], c2[2]);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const started = performance.now();

    const paint = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const bw = Math.max(1, Math.floor(width * dpr));
      const bh = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 4 : (now - started) / 1000);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce) frame = requestAnimationFrame(paint);
    };

    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2L12 0z"
      />
    </svg>
  );
}

function SoulSeal() {
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0" aria-hidden="true">
      <path d="M32 4 60 32 32 60 4 32Z" className="fill-primary" />
      <path d="M32 16 48 32 32 48 16 32Z" className="fill-accent" />
      <circle cx="32" cy="32" r="4" className="fill-yellow" />
    </svg>
  );
}

export function QuizApp() {
  const [lang, setLang] = useState<Lang>("en");
  const [hydrated, setHydrated] = useState(false);
  const [phase, setPhase] = useState<Phase>("cover");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [questions, setQuestions] = useState<Question[]>(QUESTIONS);
  const [draft, setDraft] = useState<QuestionEdit[]>(() => toEdits(QUESTIONS));
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const [barsOn, setBarsOn] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const soundTouched = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("x11-lang") ?? localStorage.getItem("exp11-lang");
      if (saved === "zh" || saved === "en") setLang(saved);
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (raw) {
        const next = readEdits(raw);
        if (next) {
          setQuestions(next);
          setDraft(toEdits(next));
        }
      }
    } catch {
      /* private mode */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    try {
      localStorage.setItem("x11-lang", lang);
    } catch {
      /* private mode */
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (!passOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setPassOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [passOpen]);

  useEffect(() => {
    if (phase !== "result") return;
    const frame = requestAnimationFrame(() => setBarsOn(true));
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  const t = ui[lang];
  const question = questions[index] ?? questions[0];
  const selected = answers[question.id];
  const totals = tally(answers, questions);
  const ranked = rankSouls(totals);
  const primary = ranked[0];
  const secondary = ranked[1];
  const gap = totals[primary] - totals[secondary];
  const code = soulCode(answers);
  const playlist = buildPlaylist(primary, secondary, gap);
  const soul = SOULS_META[primary];
  const shareLine = t.share(soul.name[lang], code);

  function toggleSound() {
    soundTouched.current = true;
    setSound((on) => {
      if (on) lounge.stop();
      else void lounge.start();
      return !on;
    });
  }

  function beginQuiz() {
    setIndex(0);
    setPhase("quiz");
    if (!soundTouched.current || sound) {
      setSound(true);
      void lounge.start();
    }
  }

  function choose(optionId: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }));
  }

  function forward() {
    if (!selected) return;
    if (index < questions.length - 1) {
      setIndex(index + 1);
      return;
    }
    setBarsOn(false);
    setCopied("idle");
    setPhase("result");
  }

  function back() {
    if (index === 0) {
      setPhase("cover");
      return;
    }
    setIndex(index - 1);
  }

  function restart() {
    setAnswers({});
    setIndex(0);
    setCopied("idle");
    setBarsOn(false);
    setPassOpen(false);
    setPhase("cover");
  }

  function openEditor() {
    setDraft(toEdits(questions));
    setPhase("edit");
  }

  function saveQuestions() {
    const next = readEdits(JSON.stringify(draft)) ?? QUESTIONS;
    setQuestions(next);
    setDraft(toEdits(next));
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(toEdits(next)));
    } catch {
      /* private mode */
    }
    setAnswers({});
    setIndex(0);
    setPhase("cover");
  }

  function resetQuestions() {
    setQuestions(QUESTIONS);
    setDraft(toEdits(QUESTIONS));
    try {
      localStorage.removeItem(QUIZ_STORAGE_KEY);
    } catch {
      /* private mode */
    }
    setAnswers({});
    setIndex(0);
  }

  function patchPrompt(id: string, key: Lang, value: string) {
    setDraft((prev) =>
      prev.map((item) => (item.id === id ? { ...item, prompt: { ...item.prompt, [key]: value } } : item)),
    );
  }

  function patchOption(questionId: string, optionId: string, key: "en" | "zh" | "soul", field: "label" | "hint" | "soul", value: string) {
    setDraft((prev) =>
      prev.map((item) => {
        if (item.id !== questionId) return item;
        return {
          ...item,
          options: item.options.map((option) => {
            if (option.id !== optionId) return option;
            if (field === "soul") return { ...option, soul: value as SoulId };
            return { ...option, [field]: { ...option[field], [key]: value } };
          }),
        };
      }),
    );
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(shareLine);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <div className="stage-grid" />
      {phase === "cover" ? <NeonWaves /> : null}
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 py-3">
          <button
            type="button"
            onClick={() => setPhase("cover")}
            className="flex min-h-11 items-center gap-2 text-left"
          >
            <Mark className="size-4 text-primary" />
            <span className="font-display text-sm font-bold tracking-wide text-fg">{t.wordmark}</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={sound}
              aria-label={sound ? t.muteSound : t.playSound}
              onClick={toggleSound}
              className={`inline-flex size-11 items-center justify-center rounded-full border ${
                sound ? "border-primary text-primary" : "border-line text-muted"
              }`}
            >
              {sound ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
            </button>
            <div role="group" aria-label={t.langLabel} className="flex rounded-full border border-line p-1">
            <LangButton active={lang === "en"} onClick={() => setLang("en")}>
              EN
            </LangButton>
            <LangButton active={lang === "zh"} onClick={() => setLang("zh")}>
              繁中
            </LangButton>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-3xl px-5 pb-16 pt-8">
        {phase === "cover" ? (
          <section className="enter cover relative z-10 flex flex-col justify-center py-8">
            <div className="relative">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold tracking-widest text-accent">
              <Mark className="size-3" />
              {t.wordmark.toUpperCase()}
            </p>
            <h1
              className={`max-w-xl font-display text-5xl font-bold leading-tight tracking-wide sm:text-7xl ${
                lang === "en" ? "uppercase" : ""
              }`}
            >
              <span className="text-fg">{t.titleLead}</span>{" "}
              <span className="text-primary">{t.titleTail}</span>
            </h1>
            <p
              className={`mt-5 max-w-xl font-display text-lg font-bold leading-snug sm:text-2xl ${
                lang === "en" ? "uppercase tracking-wide" : ""
              }`}
            >
              <span className="text-fg">{t.line1}</span>{" "}
              <span className="text-accent">{t.line2}</span>{" "}
              <span className="text-yellow">{t.line3}</span>
            </p>
            <button
              type="button"
              onClick={beginQuiz}
              className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 font-display text-base font-bold text-primary-ink"
            >
              {t.start}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <p className="mt-4 text-sm text-muted">{t.meta}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {SOULS.map((id) => (
                <li
                  key={id}
                  className="rounded-full border border-yellow px-3 py-1 text-sm text-yellow"
                >
                  {SOULS_META[id].name[lang]}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-lg text-sm text-muted">{t.note}</p>
            </div>
          </section>
        ) : null}

        {phase === "edit" ? (
          <section className="enter">
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{t.editTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted">{t.editNote}</p>
            <div className="mt-6 space-y-4">
              {draft.map((item, qIndex) => (
                <fieldset key={item.id} className="border border-line p-4">
                  <legend className="px-2 font-display text-sm font-bold text-yellow">
                    {String(qIndex + 1).padStart(2, "0")}
                  </legend>
                  <label className="mt-2 block text-xs font-bold text-accent">
                    {t.promptEn}
                    <textarea
                      value={item.prompt.en}
                      onChange={(event) => patchPrompt(item.id, "en", event.target.value)}
                      rows={2}
                      className="mt-1 w-full border border-line bg-bg px-3 py-2 text-base text-fg"
                    />
                  </label>
                  <label className="mt-3 block text-xs font-bold text-accent">
                    {t.promptZh}
                    <textarea
                      value={item.prompt.zh}
                      onChange={(event) => patchPrompt(item.id, "zh", event.target.value)}
                      rows={2}
                      className="mt-1 w-full border border-line bg-bg px-3 py-2 text-base text-fg"
                    />
                  </label>
                  <div className="mt-4 space-y-4">
                    {item.options.map((option, oIndex) => (
                      <div key={option.id} className="border border-line p-3">
                        <p className="font-display text-sm font-bold text-fg">{oIndex + 1}</p>
                        <div className="mt-2 grid gap-3 sm:grid-cols-2">
                          <label className="block text-xs font-bold text-accent">
                            {t.optionEn}
                            <input
                              value={option.label.en}
                              onChange={(event) => patchOption(item.id, option.id, "en", "label", event.target.value)}
                              className="mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
                            />
                          </label>
                          <label className="block text-xs font-bold text-accent">
                            {t.optionZh}
                            <input
                              value={option.label.zh}
                              onChange={(event) => patchOption(item.id, option.id, "zh", "label", event.target.value)}
                              className="mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
                            />
                          </label>
                          <label className="block text-xs font-bold text-accent">
                            {t.hintEn}
                            <input
                              value={option.hint.en}
                              onChange={(event) => patchOption(item.id, option.id, "en", "hint", event.target.value)}
                              className="mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
                            />
                          </label>
                          <label className="block text-xs font-bold text-accent">
                            {t.hintZh}
                            <input
                              value={option.hint.zh}
                              onChange={(event) => patchOption(item.id, option.id, "zh", "hint", event.target.value)}
                              className="mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
                            />
                          </label>
                        </div>
                        <label className="mt-3 block text-xs font-bold text-accent">
                          {t.pointsTo}
                          <select
                            value={option.soul}
                            onChange={(event) => patchOption(item.id, option.id, "soul", "soul", event.target.value)}
                            className="mt-1 h-11 w-full border border-line bg-bg px-3 text-base text-fg"
                          >
                            {SOULS.map((id) => (
                              <option key={id} value={id}>
                                {SOULS_META[id].name[lang]}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={saveQuestions}
                className="inline-flex h-12 items-center rounded-full bg-primary px-5 font-display text-base font-bold text-primary-ink"
              >
                {t.save}
              </button>
              <button
                type="button"
                onClick={resetQuestions}
                className="inline-flex h-12 items-center rounded-full border border-line px-5 font-display text-base font-bold text-fg"
              >
                {t.reset}
              </button>
              <button
                type="button"
                onClick={() => setPhase("cover")}
                className="inline-flex h-12 items-center px-2 text-sm text-muted"
              >
                {t.back}
              </button>
            </div>
          </section>
        ) : null}

        {phase === "quiz" ? (
          <section key={question.id} className="enter">
            <div className="mb-6">
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <p className="text-sm font-bold tracking-wide text-accent">
                  {t.questionOf(index + 1)}
                </p>
                <p className="text-sm tabular-nums text-muted">{index + 1}/10</p>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-line"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={10}
                aria-valuenow={index + 1}
                aria-label={t.questionOf(index + 1)}
              >
                <div
                  className="meter h-full rounded-full bg-yellow"
                  style={{ width: `${((index + (selected ? 1 : 0.35)) / 10) * 100}%` }}
                />
              </div>
            </div>

            <h2 tabIndex={-1} className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              {question.prompt[lang]}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {question.options.map((option) => {
                const Icon = ICONS[option.icon];
                const on = selected === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(option.id)}
                    className={`flex min-h-16 items-start gap-3 rounded-card border bg-surface p-4 text-left ${
                      on ? "pick border-primary bg-surface-2" : "border-line"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border ${
                        on ? "border-primary text-primary" : "border-line text-accent"
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className="font-display text-base font-bold leading-snug">
                          {option.label[lang]}
                        </span>
                        {on ? <Check className="size-4 shrink-0 text-primary" aria-hidden="true" /> : null}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{option.hint[lang]}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={back}
                className="inline-flex h-12 items-center gap-2 px-1 text-sm text-muted"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t.back}
              </button>
              <button
                type="button"
                disabled={!selected}
                onClick={forward}
                className="inline-flex h-12 min-w-36 items-center justify-center gap-2 rounded-full bg-primary px-6 font-display text-base font-bold text-primary-ink disabled:opacity-40"
              >
                {index === questions.length - 1 ? t.finish : t.next}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : null}

        {phase === "result" ? (
          <section className="enter">
            <p className="text-sm font-bold tracking-widest text-accent">{t.resultKicker}</p>
            <div className="mt-3 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-4xl font-bold leading-tight sm:text-6xl">
                  {soul.name[lang]}
                </h2>
                <p className="mt-3 max-w-lg text-lg text-fg">{soul.tag[lang]}</p>
              </div>
              <div className="hidden sm:block">
                <SoulSeal />
              </div>
            </div>

            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm">
              <span className="text-muted">{t.soulId}</span>
              <span className="font-display font-bold tabular-nums tracking-wide text-yellow">{code}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base text-muted">{soul.blurb[lang]}</p>
            {totals[secondary] > 0 ? (
              <p className="mt-2 text-sm text-fg">{t.closest(SOULS_META[secondary].name[lang])}</p>
            ) : null}

            <ul className="mt-5 flex flex-wrap gap-2">
              {soul.tags[lang].map((tag) => (
                <li key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-accent">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 border border-line bg-surface p-4 sm:p-5">
              <h3 className="font-display text-base font-bold">{t.mix}</h3>
              <ul className="mt-4 space-y-3">
                {ranked.map((id) => {
                  const pct = Math.round((totals[id] / TOTAL_POINTS) * 100);
                  const win = id === primary;
                  return (
                    <li key={id}>
                      <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                        <span className={win ? "font-bold text-fg" : "text-muted"}>
                          {SOULS_META[id].name[lang]}
                        </span>
                        <span className="tabular-nums text-muted">{pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-line">
                        <div
                          className={`meter h-full rounded-full ${win ? "bg-primary" : "bg-accent"}`}
                          style={{ width: barsOn ? `${pct}%` : "0%" }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-4 border border-line bg-surface">
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-5">
                <div>
                  <p className="text-xs tracking-widest text-accent">{t.playlistKicker}</p>
                  <p className="mt-1 text-sm text-muted">{t.playlistNote}</p>
                </div>
                <div className="eq" aria-hidden="true">
                  <span /><span /><span /><span />
                </div>
              </div>
              <ol>
                {playlist.map((track, i) => (
                  <li
                    key={`${track.artist}-${track.title.en}`}
                    className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 sm:px-5"
                  >
                    <span className="w-6 shrink-0 font-display text-sm tabular-nums text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-bold leading-snug">{track.title[lang]}</span>
                      <span className="block text-sm text-muted">{track.artist}</span>
                    </span>
                    <span className="shrink-0 text-sm tabular-nums text-muted">{track.time}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 flex items-center gap-4 border border-line bg-surface p-4 sm:hidden">
              <SoulSeal />
              <p className="text-sm text-muted">
                {t.soulId} <span className="font-display font-bold text-yellow">{code}</span>
              </p>
            </div>

            <p className="mt-6 text-sm text-fg" aria-live="polite">
              {shareLine}
            </p>
            {copied === "fail" ? <p className="mt-2 text-sm text-accent">{t.copyFail}</p> : null}

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPassOpen(true)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 font-display text-base font-bold text-primary-ink"
              >
                <Download className="size-4" aria-hidden="true" />
                {t.savePass}
              </button>
              <button
                type="button"
                onClick={copyResult}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-display text-base font-bold text-fg"
              >
                <Copy className="size-4" aria-hidden="true" />
                {copied === "ok" ? t.copied : t.copy}
              </button>
              <button
                type="button"
                onClick={restart}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-display text-base font-bold text-fg"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                {t.again}
              </button>
            </div>
          </section>
        ) : null}
      </main>
      {passOpen && phase === "result" ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-bg/95 px-4 py-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pass-title"
            className="mx-auto flex w-full max-w-md flex-col items-center"
          >
            <h2 id="pass-title" className="sr-only">
              {t.passAlt(soul.name[lang])}
            </h2>
            <img
              src={PASS_SRC[primary]}
              alt={t.passAlt(soul.name[lang])}
              width={1080}
              height={1920}
              className="h-auto max-h-[72vh] w-auto max-w-full rounded-sm border border-line"
            />
            <a
              href={PASS_SRC[primary]}
              download={PASS_FILE[primary]}
              className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 font-display text-base font-bold text-primary-ink"
            >
              <Download className="size-4" aria-hidden="true" />
              {t.downloadPass}
            </a>
            <p className="mt-3 max-w-sm text-center text-sm text-fg">{t.passNote}</p>
            <button
              type="button"
              onClick={() => setPassOpen(false)}
              className="mt-4 inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 font-display text-base font-bold text-fg"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t.backResults}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function LangButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-9 min-w-12 items-center justify-center rounded-full px-3 text-sm font-bold ${
        active ? "bg-primary text-primary-ink" : "text-muted"
      }`}
    >
      {children}
    </button>
  );
}
