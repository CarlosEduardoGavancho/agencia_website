// Machu Picchu Andean Trip — SVG Logo recreated from brand guidelines
// Inca stepped-fret frame + mountain icon + brand typography

interface LogoProps {
  variant?: "light" | "dark" | "color";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const sizes = {
  sm: { icon: 32, text: "text-sm" },
  md: { icon: 44, text: "text-base" },
  lg: { icon: 64, text: "text-xl" },
};

export default function BrandLogo({
  variant = "light",
  size = "md",
  showText = true,
}: LogoProps) {
  const { icon, text } = sizes[size];

  const oliveColor = variant === "dark" ? "#6e7049" : "#7a8050";
  const terracottaColor = "#894c2d";
  const textColor =
    variant === "light"
      ? "#f4e4ca"
      : variant === "dark"
      ? "#2a2d32"
      : "#413d24";
  const subTextColor =
    variant === "light" ? "rgba(244,228,202,0.7)" : "rgba(65,61,36,0.6)";

  return (
    <div className="flex items-center gap-2.5">
      {/* Icon: Inca frame + mountain */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Inca stepped-fret top-left */}
        <path
          d="M4 4 H16 V8 H8 V16 H4 Z"
          fill={oliveColor}
          opacity="0.9"
        />
        {/* Inca stepped-fret top-right */}
        <path
          d="M60 4 H48 V8 H56 V16 H60 Z"
          fill={oliveColor}
          opacity="0.9"
        />
        {/* Inca stepped-fret bottom-left */}
        <path
          d="M4 60 H16 V56 H8 V48 H4 Z"
          fill={oliveColor}
          opacity="0.9"
        />
        {/* Inca stepped-fret bottom-right */}
        <path
          d="M60 60 H48 V56 H56 V48 H60 Z"
          fill={oliveColor}
          opacity="0.9"
        />

        {/* Center top step detail */}
        <path
          d="M28 4 H36 V10 H32 V14 H28 V10 H24 V4 H28 Z"
          fill={oliveColor}
          opacity="0.7"
        />

        {/* Mountain range — back peaks */}
        <path
          d="M14 46 L24 26 L30 34 L38 18 L44 30 L50 46 Z"
          fill={oliveColor}
          opacity="0.4"
        />

        {/* Mountain range — front main peak (terracotta) */}
        <path
          d="M18 46 L32 22 L46 46 Z"
          fill={terracottaColor}
        />
        {/* Snow cap */}
        <path
          d="M32 22 L28 32 L32 30 L36 32 Z"
          fill="#f4e4ca"
          opacity="0.85"
        />
        {/* Bird / condor silhouette */}
        <path
          d="M26 36 Q28 34 30 36 Q32 38 34 36 Q36 34 38 36"
          stroke="#f4e4ca"
          strokeWidth="1.2"
          fill="none"
          opacity="0.7"
          strokeLinecap="round"
        />

        {/* Base ground line */}
        <line
          x1="12"
          y1="46"
          x2="52"
          y2="46"
          stroke={oliveColor}
          strokeWidth="1.5"
          opacity="0.5"
        />
      </svg>

      {/* Text */}
      {showText && (
        <div className="leading-none">
          <p
            className={`font-playfair font-bold tracking-wide ${text}`}
            style={{ color: textColor }}
          >
            Machu Picchu
          </p>
          <p
            className="font-lato font-semibold tracking-[0.2em] uppercase"
            style={{ color: subTextColor, fontSize: "0.6em" }}
          >
            Andean Trip
          </p>
        </div>
      )}
    </div>
  );
}
