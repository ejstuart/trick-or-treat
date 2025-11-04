import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { startSpin, setShouldRigToPlease } from '../../store/slices/spinnerSlice';
import { calculateSlices } from '../../utils/wheelGeometry';
import { calculateSpinTarget, selectRandomSlice } from '../../utils/spinnerPhysics';

export default function SpinnerControls() {
  const dispatch = useAppDispatch();
  const { tricks, treats } = useAppSelector((state) => state.game);
  const { isSpinning, spinCount, shouldRigToPlease } = useAppSelector((state) => state.spinner);

  const slices = calculateSlices(tricks, treats);

  const handleSpin = () => {
    if (isSpinning || slices.length === 0) return;

    let selectedIndex;
    let targetRotation;

    // Check if we should rig the spin to "Please!?"
    if (shouldRigToPlease) {
      // Find "Please!?" in the current slices
      const pleaseIndex = slices.findIndex(slice => slice.text.includes('Please'));

      if (pleaseIndex !== -1) {
        // Rig the spin to land on "Please!?"
        selectedIndex = pleaseIndex;
        targetRotation = calculateSpinTarget(slices, selectedIndex);

        dispatch(startSpin({ targetRotation, selectedIndex }));
        // Reset the flag after using it
        dispatch(setShouldRigToPlease(false));
        return;
      } else {
        // "Please!?" not found, clear flag and fall through to normal spin
        dispatch(setShouldRigToPlease(false));
      }
    }

    // NORMAL SPIN: Random selection
    selectedIndex = selectRandomSlice(slices);
    targetRotation = calculateSpinTarget(slices, selectedIndex);

    dispatch(startSpin({ targetRotation, selectedIndex }));
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning || slices.length === 0}
        className={`text-2xl font-bold py-6 px-12 rounded-2xl shadow-2xl transition-all ${
          isSpinning || slices.length === 0
            ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
            : 'bg-gradient-to-r from-trick to-treat text-white hover:scale-110 active:scale-95 hover:shadow-3xl'
        }`}
      >
        {isSpinning ? 'Spinning...' : 'SPIN!'}
      </button>

      {/* Stats */}
      <div className="flex gap-4 items-center">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
          <span className="text-sm">Spins: </span>
          <span className="font-bold text-lg">{spinCount}</span>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white">
          <span className="text-sm">Items Remaining: </span>
          <span className="font-bold text-lg">{slices.length}</span>
        </div>
      </div>

      {/* Helper text */}
      {!isSpinning && slices.length > 0 && (
        <p className="text-white/80 text-sm text-center">
          Click the SPIN button or the wheel to spin!
        </p>
      )}
    </div>
  );
}
