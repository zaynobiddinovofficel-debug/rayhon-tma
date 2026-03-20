import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Star, Send, CheckCircle2 } from 'lucide-react';
import VoiceFeedback from '../components/feedback/VoiceFeedback';
import { submitFeedback } from '../api/menuService';

export default function Feedback() {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [audioBlob, setAudioBlob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!rating) return;
    setLoading(true);
    await submitFeedback({ name, rating, comment, hasAudio: !!audioBlob });
    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setName(''); setRating(0); setComment(''); setAudioBlob(null);
    }, 3000);
  };

  const activeRating = hoverRating || rating;

  return (
    <div className="px-4 py-4 pb-8">
      <h1 className="text-xl font-bold text-gray-900 mb-1">{t('feedback.title')}</h1>
      <p className="text-sm text-gray-400 mb-5">{t('feedback.subtitle')}</p>

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">{t('feedback.nameLabel')}</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t('feedback.namePlaceholder')}
            className="w-full px-4 py-3 rounded-2xl text-sm outline-none bg-white"
            style={{ border: '1.5px solid #F3F4F6', color: '#111' }}
            onFocus={e => e.target.style.borderColor = '#EAB308'}
            onBlur={e => e.target.style.borderColor = '#F3F4F6'}
          />
        </div>

        {/* Rating */}
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-2 block">{t('feedback.ratingLabel')}</label>
          <div className="flex gap-2 items-center">
            {[1,2,3,4,5].map(star => (
              <motion.button
                key={star}
                whileTap={{ scale: 0.8 }}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}>
                <Star
                  size={32}
                  fill={star <= activeRating ? '#EAB308' : 'none'}
                  stroke={star <= activeRating ? '#EAB308' : '#D1D5DB'}
                  strokeWidth={1.5}
                />
              </motion.button>
            ))}
            {activeRating > 0 && (
              <span className="text-sm font-medium text-gray-500 ml-1">
                {t(`feedback.stars`)[activeRating - 1]}
              </span>
            )}
          </div>
        </div>

        {/* Voice feedback */}
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">{t('feedback.voiceTitle')}</label>
          <VoiceFeedback onAudioReady={setAudioBlob} />
        </div>

        {/* Comment */}
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">{t('feedback.commentLabel')}</label>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder={t('feedback.commentPlaceholder')}
            rows={3}
            className="w-full px-4 py-3 rounded-2xl text-sm outline-none bg-white resize-none"
            style={{ border: '1.5px solid #F3F4F6', color: '#111' }}
            onFocus={e => e.target.style.borderColor = '#EAB308'}
            onBlur={e => e.target.style.borderColor = '#F3F4F6'}
          />
        </div>

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={!rating || loading}
          className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
          style={{ background: rating ? 'linear-gradient(135deg, #EAB308, #EA580C)' : '#9CA3AF' }}>
          <Send size={17} />
          {t('feedback.submit')}
        </motion.button>
      </div>

      {/* Success toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-24 left-4 right-4 max-w-sm mx-auto rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl z-50"
            style={{ background: '#16A34A', maxWidth: '400px', left: '50%', transform: 'translateX(-50%)', width: 'calc(100% - 2rem)' }}>
            <CheckCircle2 size={20} className="text-white flex-shrink-0" />
            <span className="text-white text-sm font-semibold">{t('feedback.success')}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
