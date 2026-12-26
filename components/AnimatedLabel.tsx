
"use client";

type AnimatedLabelProps = {
  text?: string;
  className?: string;
};

export default function AnimatedLabel({
  text = "Créativité & émotion",
  className = "",
}: AnimatedLabelProps) {
  return (
    <span
      className={`animated-label ${className}`}
      aria-label={text}
    >
      <span className="animated-label-inner" aria-hidden="true">
        {Array.from(text).map((letter, index) => (
          <span
            key={`${index}-${letter}`}
            className="animated-letter"
            style={{
              animationDelay: `${index * 0.07}s`,
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}
