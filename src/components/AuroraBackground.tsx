/**
 * Глобальный слой атмосферы: aurora-блобы + виньетка глубины.
 * Блобы — крупные размытые градиенты с медленным CSS-дрейфом (22–28s, alternate).
 * Виньетка прижимает края страницы к темноте — контент «всплывает» к центру.
 * Анимации отключаются через prefers-reduced-motion (см. index.css).
 */
export default function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="animate-aurora-1 absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-violet-600/20 blur-3xl will-change-transform" />
      <div className="animate-aurora-2 absolute top-1/3 -right-52 h-[32rem] w-[32rem] rounded-full bg-cyan-500/15 blur-3xl will-change-transform" />
      <div className="animate-aurora-3 absolute -bottom-48 left-1/4 h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/10 blur-3xl will-change-transform" />
      <div className="animate-aurora-2 absolute top-[62%] -left-64 h-[26rem] w-[26rem] rounded-full bg-indigo-600/12 blur-3xl will-change-transform" />

      {/* виньетка глубины */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(125% 95% at 50% 28%, transparent 38%, rgba(5, 5, 10, 0.6) 100%)",
        }}
      />
    </div>
  );
}
