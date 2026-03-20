import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mic, Square, Play, Pause, Trash2 } from 'lucide-react';

function WaveAnimation() {
  return (
    <div className="flex items-center gap-0.5 h-8">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full"
          style={{ background: '#EA580C' }}
          animate={{
            height: [4, Math.random() * 24 + 8, 4],
          }}
          transition={{
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            delay: i * 0.05,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function StaticWave({ audioData }) {
  const bars = 30;
  return (
    <div className="flex items-center gap-0.5 h-8">
      {[...Array(bars)].map((_, i) => (
        <div
          key={i}
          className="w-1 rounded-full"
          style={{
            background: '#EAB308',
            height: `${Math.sin(i * 0.4) * 10 + 12}px`,
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  );
}

export default function VoiceFeedback({ onAudioReady }) {
  const { t } = useTranslation();
  const [state, setState] = useState('idle'); // idle | recording | done | playing
  const [duration, setDuration] = useState(0);
  const [playProgress, setPlayProgress] = useState(0);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const [audioBlob, setAudioBlob] = useState(null);

  useEffect(() => () => {
    clearInterval(timerRef.current);
    if (audioRef.current) audioRef.current.pause();
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      audioChunksRef.current = [];

      mr.ondataavailable = (e) => audioChunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        audioRef.current = new Audio(url);
        audioRef.current.onended = () => setState('done');
        onAudioReady?.(blob);
        stream.getTracks().forEach((t) => t.stop());
        setState('done');
      };

      mr.start();
      setState('recording');
      setDuration(0);
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch {
      alert('Mikrofon ruxsati kerak!');
    }
  };

  const stopRecording = () => {
    clearInterval(timerRef.current);
    mediaRecorderRef.current?.stop();
  };

  const playAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.play();
    setState('playing');
  };

  const pauseAudio = () => {
    audioRef.current?.pause();
    setState('done');
  };

  const deleteRecording = () => {
    audioRef.current?.pause();
    audioRef.current = null;
    setAudioBlob(null);
    setDuration(0);
    onAudioReady?.(null);
    setState('idle');
  };

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="rounded-2xl p-4" style={{ background: '#F8F9FA', border: '1.5px solid #F3F4F6' }}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-gray-700">{t('feedback.voiceTitle')}</span>
        {state !== 'idle' && (
          <span className="text-xs font-mono" style={{ color: state === 'recording' ? '#EA580C' : '#6B7280' }}>
            {formatTime(duration)}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        {state === 'idle' && (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3 py-3">
            <p className="text-xs text-gray-400">{t('feedback.voiceHint')}</p>
            <motion.button
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.04 }}
              onClick={startRecording}
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
              <Mic size={26} className="text-white" />
            </motion.button>
          </motion.div>
        )}

        {state === 'recording' && (
          <motion.div key="recording" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-xs font-semibold" style={{ color: '#EA580C' }}>{t('feedback.recording')}</span>
            </div>
            <WaveAnimation />
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={stopRecording}
              className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: '#EA580C' }}>
              <Square size={20} className="text-white" fill="white" />
            </motion.button>
          </motion.div>
        )}

        {(state === 'done' || state === 'playing') && (
          <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={state === 'playing' ? pauseAudio : playAudio}
              className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-white"
              style={{ background: '#16A34A' }}>
              {state === 'playing' ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" />}
            </motion.button>

            <div className="flex-1">
              <StaticWave />
              <div className="text-xs text-gray-400 mt-1">{t('feedback.recordingDone')} · {formatTime(duration)}</div>
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={deleteRecording}
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: '#FEE2E2' }}>
              <Trash2 size={15} style={{ color: '#EF4444' }} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
