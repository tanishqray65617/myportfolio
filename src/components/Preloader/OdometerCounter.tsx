const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

interface DigitColumnProps {
  columnId: 'hundreds' | 'tens' | 'ones';
}

function DigitColumn({ columnId }: DigitColumnProps) {
  return (
    <span
      className="relative inline-block h-[1em] overflow-hidden leading-none align-top"
      aria-hidden="true"
    >
      <span
        data-odometer-col={columnId}
        className="flex flex-col will-change-transform"
      >
        {DIGITS.map((digit) => (
          <span
            key={`${columnId}-${digit}`}
            className="block h-[1em] leading-none"
          >
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Left-aligned, oversized odometer-style numerical counter (00 -> 100).
 * Each digit column is independently animated vertically through a fixed-height
 * clipping boundary via GSAP.
 */
export function OdometerCounter() {
  return (
    <div
      data-odometer-mask
      className="overflow-hidden"
    >
      <div
        data-odometer-root
        className="inline-flex items-baseline font-[var(--font-grotesk)] font-light leading-none tracking-[-0.04em] text-[#E8E8E8] tabular-nums will-change-transform"
        style={{ fontSize: 'clamp(4.25rem, 13vw, 11.5rem)' }}
      >
        {/* Hundreds column starts collapsed/hidden until 100 */}
        <span
          data-odometer-hundreds-wrap
          className="inline-block overflow-hidden"
          style={{ width: 0 }}
        >
          <DigitColumn columnId="hundreds" />
        </span>
        <DigitColumn columnId="tens" />
        <DigitColumn columnId="ones" />
      </div>
    </div>
  );
}
