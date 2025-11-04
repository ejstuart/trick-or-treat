import { useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { completeSpin } from '../../store/slices/spinnerSlice';
import { decrementItemCounter, recordSpinHistory } from '../../store/slices/gameSlice';
import { calculateSlices, createSlicePath, getTextPosition } from '../../utils/wheelGeometry';

export default function SpinnerWheel() {
  const dispatch = useAppDispatch();
  const { tricks, treats } = useAppSelector((state) => state.game);
  const { isSpinning, targetRotation, rotation, result } = useAppSelector((state) => state.spinner);
  const wheelRef = useRef<SVGGElement>(null);

  const slices = calculateSlices(tricks, treats);

  // Web Animations API - replaces CSS animation approach
  useEffect(() => {
    if (!wheelRef.current || !isSpinning) return;

    const wheel = wheelRef.current;

    // Create Web Animation
    const animation = wheel.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: `rotate(${targetRotation}deg)` }
      ],
      {
        duration: 4000,
        easing: 'cubic-bezier(0.17, 0.67, 0.12, 0.99)',
        fill: 'forwards'
      }
    );

    // Handle completion
    animation.finished.then(() => {
      // Determine which slice was selected
      const normalizedTarget = ((360 - (targetRotation % 360)) + 360) % 360;

      const selectedIndex = slices.findIndex((slice) => {
        return normalizedTarget >= slice.startAngle && normalizedTarget < slice.endAngle;
      });

      const finalIndex = selectedIndex >= 0 ? selectedIndex : 0;
      const selectedItem = slices[finalIndex];

      dispatch(
        completeSpin({
          item: {
            id: selectedItem.id,
            text: selectedItem.text,
            type: selectedItem.type,
          },
          rotation: targetRotation,
        })
      );

      // Record spin to history and decrement counter in database
      dispatch(
        recordSpinHistory({
          itemId: selectedItem.id,
          itemText: selectedItem.text,
          itemType: selectedItem.type,
          rotation: targetRotation,
        })
      );

      dispatch(decrementItemCounter(selectedItem.id));
    });

    // Cleanup on unmount or new spin
    return () => {
      animation.cancel();
    };
  }, [isSpinning, targetRotation, slices, dispatch]);

  if (slices.length === 0) {
    return (
      <div className="w-full aspect-square max-w-md mx-auto flex items-center justify-center">
        <p className="text-white text-xl">No items to display</p>
      </div>
    );
  }

  const radius = 180;
  const textRadius = 120;

  return (
    <div className="relative w-[650px] h-[650px] mx-auto flex-shrink-0">
      {/* Wheel */}
      <svg viewBox="0 0 400 400" width="650" height="650" className="block">
        <g transform="translate(200, 200)">
          <g ref={wheelRef} style={{ transform: `rotate(${rotation}deg)` }}>
            {/* Background circle */}
            <circle r={radius + 5} fill="#1a1a1a" />

            {/* Slices */}
            {slices.map((slice) => {
              const color = slice.type === 'trick' ? 'var(--color-trick)' : 'var(--color-treat)';
              const path = createSlicePath(slice.startAngle, slice.endAngle, radius);
              const textPos = getTextPosition(slice.centerAngle, textRadius);

              return (
                <g key={slice.id}>
                  {/* Slice path */}
                  <path d={path} fill={color} stroke="white" strokeWidth="3" />

                  {/* Text label */}
                  <text
                    x={textPos.x}
                    y={textPos.y}
                    transform={`rotate(${slice.centerAngle + 90}, ${textPos.x}, ${textPos.y})`}
                    className="fill-white font-bold text-sm"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{ pointerEvents: 'none' }}
                  >
                    {result && result.id === slice.id ? slice.text : (slice.type === 'trick' ? 'Trick' : 'Treat')}
                  </text>
                </g>
              );
            })}

            {/* Center decoration */}
            <circle r="35" fill="white" stroke="black" strokeWidth="3" />
            <text
              x="0"
              y="0"
              className="text-4xl"
              textAnchor="middle"
              dominantBaseline="central"
              style={{ pointerEvents: 'none' }}
            >
              🎃
            </text>
          </g>
        </g>

        {/* Pointer at top - renders on top of wheel */}
        <g transform="translate(200, 200)">
          <path
            d="M -10 -195 L 10 -195 L 0 -175 Z"
            fill="white"
            stroke="black"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}
