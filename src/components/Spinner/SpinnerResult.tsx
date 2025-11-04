import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearResult, setShouldRigToPlease } from '../../store/slices/spinnerSlice';
import Modal from '@mui/material/Modal';

// Check if current time is in the "Take a shot" window (10:50pm - 11:30pm)
function isInShotTimeWindow(): boolean {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const totalMinutes = hours * 60 + minutes;

  // 10:50pm = 22:50 = 1370 minutes
  // 11:30pm = 23:30 = 1410 minutes
  const startTime = 22 * 60 + 50; // 1370
  const endTime = 23 * 60 + 30;   // 1410

  return totalMinutes >= startTime && totalMinutes <= endTime;
}

export default function SpinnerResult() {
  const dispatch = useAppDispatch();
  const { result } = useAppSelector((state) => state.spinner);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    // Trigger flip animation after a short delay
    const timer = setTimeout(() => {
      setIsFlipped(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Check if this result is "Can I have 20 bucks?" to rig the next spin
    if (result && result.text.includes('20 bucks')) {
      dispatch(setShouldRigToPlease(true));
    } else {
      dispatch(setShouldRigToPlease(false));
    }
  }, [result, dispatch]);

  const handleClose = () => {
    setIsFlipped(false);
    setTimeout(() => {
      dispatch(clearResult());
    }, 300);
  };

  if (!result) return null;

  // Check if we should override with "Take a shot"
  const isTimeOverride = isInShotTimeWindow();
  const displayText = isTimeOverride ? 'Take a shot' : result.text;

  // Always show as trick (purple) for time override
  const isTrick = isTimeOverride ? true : result.type === 'trick';
  const bgGradient = isTrick
    ? 'from-trick-dark to-trick'
    : 'from-treat-dark to-treat';
  const emoji = isTrick ? '👻' : '🍬';
  const title = isTrick ? 'TRICK!' : 'TREAT!';

  return (
    <Modal
      open={!!result}
      onClose={handleClose}
      aria-labelledby="result-title"
      aria-describedby="result-message"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
          },
        },
      }}
    >
      <div className="relative w-full max-w-4xl mx-4 outline-none">
        {/* Flip Card Container */}
        <div className="perspective-1000">
          <div
            className={`relative w-full min-h-[600px] transition-transform duration-600 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front of Card (Question Mark) */}
            <div
              className={`absolute inset-0 backface-hidden bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] border-4 border-white/20 p-16 flex flex-col items-center justify-center ${
                isFlipped ? 'invisible' : 'visible'
              }`}
            >
              <div className="text-[200px] mb-8">❓</div>
              <p className="text-white text-4xl font-bold">Shuffling...</p>
            </div>

            {/* Back of Card (Result) */}
            <div
              className={`backface-hidden rotate-y-180 bg-gradient-to-br ${bgGradient} rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] border-4 border-white/20 p-16 flex flex-col items-center justify-center min-h-[600px] ${
                isFlipped ? 'visible' : 'invisible'
              }`}
            >
              {/* Emoji */}
              <div className="text-[180px] mb-8 animate-bounce-in">{emoji}</div>

              {/* Title */}
              <h2
                id="result-title"
                className="text-7xl font-bold text-white mb-8 text-center drop-shadow-lg"
              >
                {title}
              </h2>

              {/* Message */}
              <p
                id="result-message"
                className="text-4xl text-white text-center mb-12 px-8 drop-shadow-lg max-w-3xl"
              >
                {displayText}
              </p>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="bg-white text-gray-800 font-bold text-xl py-4 px-12 rounded-xl hover:scale-105 active:scale-95 transition-transform shadow-xl"
              >
                Spin Again
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
