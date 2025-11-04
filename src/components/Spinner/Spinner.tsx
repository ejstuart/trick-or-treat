import SpinnerWheel from './SpinnerWheel';
import SpinnerControls from './SpinnerControls';
import SpinnerResult from './SpinnerResult';
import { useAppSelector } from '../../store/hooks';

export default function Spinner() {
  const { result } = useAppSelector((state) => state.spinner);

  return (
    <>
      <div className="relative">
        {/* Main Spinner Area */}
        <div className="space-y-8">
          <SpinnerWheel />
          <SpinnerControls />
        </div>
      </div>

      {/* Result Modal/Overlay - Outside relative container for proper fixed positioning */}
      {result && <SpinnerResult />}
    </>
  );
}
