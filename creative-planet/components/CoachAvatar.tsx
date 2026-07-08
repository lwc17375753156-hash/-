export default function CoachAvatar({ size = 40 }: { size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full shadow-softer"
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 35% 30%, #B7B0FF 0%, #6C63FF 60%, #564FCC 100%)",
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 40 40" fill="none">
        {/* 精灵光环 */}
        <path
          d="M20 3c1 3-1 5-1 8"
          stroke="#FFD43B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="20.5" cy="3" r="1.6" fill="#FFD43B" />
        {/* 脸部轮廓 */}
        <ellipse cx="20" cy="22" rx="13" ry="12" fill="white" fillOpacity="0.14" />
        {/* 眼睛 */}
        <circle cx="15" cy="21" r="2.2" fill="white" />
        <circle cx="25" cy="21" r="2.2" fill="white" />
        {/* 微笑 */}
        <path
          d="M15 27c1.8 2 8.2 2 10 0"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* 腮红星 */}
        <circle cx="10" cy="25" r="1" fill="#FFD43B" fillOpacity="0.8" />
        <circle cx="30" cy="25" r="1" fill="#FFD43B" fillOpacity="0.8" />
      </svg>
    </div>
  );
}
