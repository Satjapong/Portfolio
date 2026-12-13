// Original 16x16 pixel avatar, drawn from a character map.
// Edit the rows to change the drawing; each character is one pixel.

const PALETTE: Record<string, string> = {
  K: "#1d1a2f", // outline / hair
  S: "#f3c8a0", // skin
  B: "#3ec6ff", // hoodie
  G: "#c9c9d6", // laptop
  P: "#ff5fa2", // accent
};

const AVATAR = [
  ".....KKKKKK.....",
  "....KKKKKKKK....",
  "...KKKKKKKKKK...",
  "...KKSSSSSSKK...",
  "...KSSSSSSSSK...",
  "...KSKSSSSKSK...",
  "...KSSSSSSSSK...",
  "...KSSSPPSSSK...",
  "....KSSSSSSK....",
  ".....KKSSKK.....",
  "...KBBBBBBBBK...",
  "..KBBBBBBBBBBK..",
  "..KBBGGGGGGBBK..",
  "..KSKGGGPGGKSK..",
  "..KKKGGGGGGKKK..",
  "...KKKKKKKKKK...",
];

export function PixelSprite({
  size = 160,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art avatar of Satjapong holding a laptop"
      className={className}
    >
      {AVATAR.flatMap((row, y) =>
        [...row].map((ch, x) =>
          PALETTE[ch] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[ch]} />
          ) : null,
        ),
      )}
    </svg>
  );
}
