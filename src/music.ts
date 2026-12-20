// Night Shift — original 16-bar loop, 78 BPM. Schedule against the audio clock.
const changes = [
  [38, 53, 57, 60, 64],
  [43, 53, 57, 59, 64],
  [36, 52, 55, 59, 62],
  [41, 52, 57, 60, 64],
  [38, 53, 57, 60, 64],
  [43, 53, 57, 59, 62],
  [40, 55, 59, 62, 66],
  [45, 55, 58, 61, 64],
];
const melody = [
  [69, 72, 76, 74],
  [71, 69, 67, 0],
  [64, 67, 71, 74],
  [72, 69, 67, 0],
  [65, 69, 72, 76],
  [74, 71, 69, 67],
  [71, 74, 79, 76],
  [73, 70, 69, 0],
];
export function playNightShift(ctx: AudioContext) {
  const beat = 60 / 78;
  const master = ctx.createGain(),
    delay = ctx.createDelay(),
    echo = ctx.createGain();
  master.gain.value = 0.38;
  master.connect(ctx.destination);
  delay.delayTime.value = 0.75 * beat;
  echo.gain.value = 0.19;
  delay.connect(echo).connect(master);
  const noise = ctx.createBuffer(
    1,
    Math.ceil(ctx.sampleRate * 0.22),
    ctx.sampleRate,
  );
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  function note(
    n: number,
    start: number,
    length: number,
    volume: number,
    kind: "keys" | "lead" | "bass" | "kick",
  ) {
    const source = ctx.createOscillator(),
      env = ctx.createGain();
    source.type = kind === "keys" ? "triangle" : "sine";
    source.frequency.setValueAtTime(
      kind === "kick" ? 135 : 440 * 2 ** ((n - 69) / 12),
      start,
    );
    if (kind === "kick")
      source.frequency.exponentialRampToValueAtTime(42, start + 0.11);
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(
      volume,
      start + (kind === "keys" ? 0.025 : 0.006),
    );
    env.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(env).connect(master);
    if (kind === "lead") env.connect(delay);
    source.start(start);
    source.stop(start + length);
  }
  function drum(time: number, snare: boolean) {
    const s = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    s.buffer = noise;
    filter.type = snare ? "bandpass" : "highpass";
    filter.frequency.value = snare ? 1700 : 6800;
    gain.gain.setValueAtTime(snare ? 0.15 : 0.042, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + (snare ? 0.2 : 0.06));
    s.connect(filter).connect(gain).connect(master);
    s.start(time);
  }
  let bar = 0,
    next = ctx.currentTime + 0.06;
  function schedule() {
    while (next < ctx.currentTime + 0.8) {
      const i = bar % 8,
        [root, ...keys] = changes[i];
      keys.forEach((n, j) =>
        note(n, next + 0.012 * j, beat * 4, 0.075, "keys"),
      );
      note(root, next, beat * 3, 0.27, "bass");
      note(root + 7, next + beat * 2.55, beat * 1.4, 0.14, "bass");
      if (bar % 16 < 14)
        melody[i].forEach((n, j) => {
          if (n && (bar % 16 < 8 || j !== 1))
            note(
              n,
              next + beat * [0.54, 1.55, 2, 3.06][j],
              beat * 1.8,
              0.11,
              "lead",
            );
        });
      if (bar % 16 !== 15) {
        for (const b of [0, 2.55]) note(0, next + b * beat, 0.33, 0.42, "kick");
        for (const b of [1, 3]) drum(next + b * beat + 0.025, true);
        for (let b = 0; b < 4; b++) drum(next + (b + 0.55) * beat, false);
      }
      next += 4 * beat;
      bar++;
    }
  }
  schedule();
  const timer = setInterval(schedule, 250);
  return () => {
    clearInterval(timer);
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    setTimeout(() => void ctx.close(), 160);
  };
}
