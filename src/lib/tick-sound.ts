export function createTicker(src: string, volume = 0.6) {
  let ctx: AudioContext | null = null;
  let buf: AudioBuffer | null = null;
  let gain: GainNode | null = null;
  let loopSrc: AudioBufferSourceNode | null = null;
  const isLoop = () => !!buf && buf.duration > 1.5;

  function play(loop: boolean) {
    if (!ctx || !buf || !gain) return null;
    const s = ctx.createBufferSource();
    s.buffer = buf;
    s.loop = loop;
    s.connect(gain);
    s.start();
    return s;
  }

  return {
    /** Returns false if the file is missing or can't be decoded. */
    async enable(): Promise<boolean> {
      try {
        ctx ??= new AudioContext();
        gain ??= ctx.createGain();
        gain.gain.value = volume;
        gain.connect(ctx.destination);
        await ctx.resume();
        if (!buf) {
          const res = await fetch(src);
          if (!res.ok) throw new Error(String(res.status));
          buf = await ctx.decodeAudioData(await res.arrayBuffer());
        }
        if (isLoop() && !loopSrc) loopSrc = play(true);
        return true;
      } catch {
        return false;
      }
    },
    tick() {
      if (ctx?.state === "running" && !isLoop()) play(false);
    },
    suspend() {
      void ctx?.suspend();
    },
    resume() {
      void ctx?.resume();
    },
    disable() {
      loopSrc?.stop();
      loopSrc = null;
      gain?.disconnect();
      void ctx?.suspend();
    },
  };
}
