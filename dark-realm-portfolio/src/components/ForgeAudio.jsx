import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

export default function ForgeAudio() {
  const [isAudioOn, setIsAudioOn] = useState(false);
  const audioCtxRef = useRef(null);
  const droneNodesRef = useRef(null);
  const lastHoverTimeRef = useRef(0);

  // Inisialisasi Web Audio Context saat pertama kali diaktifkan pengguna
  const initAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  // 1. Efek Suara Tebasan Pedang (Sword Slash Whoosh) saat klik
  const playSlashSound = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const duration = 0.22;

    // Buffer white noise untuk desingan udara & baja
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // Bandpass filter menyapu dari tinggi ke rendah (suara sabetan)
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(2.8, now);
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration);
  }, []);

  // 2. Efek Suara Klik Mekanis Besi saat hover tombol/link
  const playMechanicalTick = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    if (now - lastHoverTimeRef.current < 0.06) return;
    lastHoverTimeRef.current = now;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.035);

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.04);
  }, []);

  // 3. Ambient Dark Realm Sub-Drone
  const startAmbientDrone = useCallback((ctx) => {
    if (droneNodesRef.current) return;

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(55, now); // Nada A1 rendah

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(82.41, now); // Nada E2 (Fifth dark interval)

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(140, now);

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.032, now + 1.4);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);

    droneNodesRef.current = { osc1, osc2, masterGain };
  }, []);

  const stopAmbientDrone = useCallback(() => {
    const nodes = droneNodesRef.current;
    const ctx = audioCtxRef.current;
    if (!nodes || !ctx) return;

    const now = ctx.currentTime;
    nodes.masterGain.gain.cancelScheduledValues(now);
    nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
    nodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

    setTimeout(() => {
      try {
        nodes.osc1.stop();
        nodes.osc2.stop();
        nodes.osc1.disconnect();
        nodes.osc2.disconnect();
      } catch {
        // Abaikan jika node sudah berhenti
      }
      droneNodesRef.current = null;
    }, 450);
  }, []);

  const toggleAudio = () => {
    if (!isAudioOn) {
      const ctx = initAudioContext();
      startAmbientDrone(ctx);
      setIsAudioOn(true);
      setTimeout(() => playSlashSound(), 60);
    } else {
      stopAmbientDrone();
      setIsAudioOn(false);
    }
  };

  // Pasang listener global untuk klik & hover saat audio aktif
  useEffect(() => {
    if (!isAudioOn) return;

    const handleGlobalClick = () => {
      playSlashSound();
    };

    const handleGlobalMouseOver = (e) => {
      const interactive = e.target.closest("a, button, [role='button']");
      if (interactive) {
        playMechanicalTick();
      }
    };

    window.addEventListener("pointerdown", handleGlobalClick);
    document.addEventListener("mouseover", handleGlobalMouseOver);

    return () => {
      window.removeEventListener("pointerdown", handleGlobalClick);
      document.removeEventListener("mouseover", handleGlobalMouseOver);
    };
  }, [isAudioOn, playSlashSound, playMechanicalTick]);

  // Bersihkan audio saat komponen unmount
  useEffect(() => {
    return () => {
      stopAmbientDrone();
    };
  }, [stopAmbientDrone]);

  return (
    <motion.button
      type="button"
      onClick={toggleAudio}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      title={
        isAudioOn
          ? "Matikan efek suara besi & atmosfer"
          : "Nyalakan efek suara tebasan pedang & atmosfer"
      }
      className={`fixed bottom-5 left-5 z-50 flex cursor-pointer items-center gap-2.5 border px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] backdrop-blur-md transition-all duration-300 ${
        isAudioOn
          ? "border-[#ff2a3c] bg-[#160709]/90 text-bone shadow-[0_0_22px_rgba(255,42,60,0.45)]"
          : "border-iron bg-obsidian/85 text-ash hover:border-blood hover:text-bone"
      }`}
    >
      {isAudioOn ? (
        <Volume2 size={13} className="text-[#ff2a3c] animate-pulse" />
      ) : (
        <VolumeX size={13} className="text-ash" />
      )}
      <span>FORGE SFX: {isAudioOn ? "ON" : "OFF"}</span>
    </motion.button>
  );
}