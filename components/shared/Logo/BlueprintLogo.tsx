type BlueprintLogoProps = {
  src?: string;
  animate?: boolean;
  className?: string;
};

export default function BlueprintLogo({
  src = "/images/shared/tc-blueprint.svg",
  animate = true,
  className = "",
}: BlueprintLogoProps) {
  return (
    <div className={`tc-blueprint ${className}`} data-motion={animate}>
      <div className="tc-blueprint__glow" aria-hidden="true" />
      <div className="tc-blueprint__grid" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} style={{ left: `${(i % 6) * 20}%`, top: `${Math.floor(i / 6) * 25}%` }} />
        ))}
      </div>
      <div className="tc-blueprint__shadow" aria-hidden="true" />
      <img
        className="tc-blueprint__logo"
        src={src}
        alt="Teconz TC logo transitioning from a blueprint wireframe into an ice-blue dimensional finish"
        width={1380}
        height={920}
        decoding="async"
      />
      <style>{`
        .tc-blueprint {
          position: relative;
          isolation: isolate;
          width: 100%;
          max-width: 720px;
          aspect-ratio: 1.25;
          margin-inline: auto;
        }
        .tc-blueprint__glow {
          position: absolute;
          inset: 2% -2%;
          background: radial-gradient(ellipse, #dae8ff80, transparent 70%);
          pointer-events: none;
        }
        .tc-blueprint__grid {
          position: absolute;
          inset: 4% 3% 12%;
          background-image:
            linear-gradient(to right, #719be51c 1px, transparent 1px),
            linear-gradient(to bottom, #719be51c 1px, transparent 1px);
          background-size: 20% 25%;
          mask-image: radial-gradient(ellipse, #000 35%, transparent 76%);
          -webkit-mask-image: radial-gradient(ellipse, #000 35%, transparent 76%);
          pointer-events: none;
        }
        .tc-blueprint__grid span {
          position: absolute;
          width: 5px;
          height: 5px;
          border: 1px solid #a8c2ef;
          border-radius: 50%;
          background: #eef4ff;
          transform: translate(-2px, -2px);
        }
        .tc-blueprint__logo {
          position: absolute;
          top: 7%;
          left: 3%;
          width: 94%;
          height: auto;
          display: block;
          z-index: 2;
        }
        .tc-blueprint__shadow {
          position: absolute;
          left: 17%;
          bottom: 7%;
          width: 66%;
          height: 5%;
          background: radial-gradient(ellipse, #5178af2e, transparent 70%);
          filter: blur(9px);
          border-radius: 50%;
        }
        .tc-blueprint[data-motion="true"] .tc-blueprint__logo {
          animation: tcBlueprintFloat 9s ease-in-out infinite;
        }
        .tc-blueprint[data-motion="true"] .tc-blueprint__shadow {
          animation: tcBlueprintShadow 9s ease-in-out infinite;
        }
        @keyframes tcBlueprintFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes tcBlueprintShadow {
          0%, 100% { transform: scale(1); opacity: .8; }
          50% { transform: scale(1.13); opacity: .45; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tc-blueprint .tc-blueprint__logo,
          .tc-blueprint .tc-blueprint__shadow { animation: none; }
        }
      `}</style>
    </div>
  );
}
