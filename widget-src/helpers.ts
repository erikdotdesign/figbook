import chroma from "chroma-js";
import { ReactionType, Swatch, SwatchGradient, ThemeType } from "../types";

export const hexToRgb = (hex: string): RGB => {
  const [r, g, b] = chroma(hex).rgb(); // 0–255
  return { r: r / 255, g: g / 255, b: b / 255 }; // normalize to 0–1
};

export const getReactionEmoji = (reactionType: ReactionType) => {
  switch(reactionType) {
    case "like":
      return "👍";
    case "love":
      return "🩷️";
    case "laugh":
      return "😂";
    case "wow":
      return "😮";
    case "sad":
      return "😢"
    case "angry":
      return "😠";
  }
};

export const getReadableTextColor = (
  background: string | string[]
): "#000" | "#fff" => {
  let bgColor: string;

  if (Array.isArray(background)) {
    const avg = chroma.average(background, "rgb");
    bgColor = avg.hex();
  } else {
    bgColor = background;
  }

  const contrastWhite = chroma.contrastAPCA("#fff", bgColor); // typically negative
  const contrastBlack = chroma.contrastAPCA("#000", bgColor); // typically positive

  // Choose the one with greater absolute contrast
  return Math.abs(contrastWhite) > Math.abs(contrastBlack) ? "#fff" : "#000";
};

export const getBackgroundColor = (theme: ThemeType, color: string | string[]) => {
  const updateColor = (color: string) => {
    return chroma(color).set("hsl.l", theme === "light" ? 0.95 : 0.12).hex()
  };
  if (Array.isArray(color)) {
    return color.map((c) => updateColor(c));
  } else {
    return updateColor(color);
  }
};

export const getBackgroundSwatch = (theme: ThemeType, swatch: Swatch): Swatch => ({
  ...swatch,
  solid: getBackgroundColor(theme, swatch.solid),
  gradient: getBackgroundColor(theme, swatch.gradient)
});

export const getFigmaGradient = (
  gradient: SwatchGradient,
  gradientWidthPct = 1, // 0 < value ≤ 1
  handleOverride: boolean = false
): any => {
  const visibleStops = gradient.map((color, index) => {
    const t = index / (gradient.length - 1); // normalized [0,1]
    const position = t * gradientWidthPct;
    return {
      position,
      color: { ...hexToRgb(color), a: 1 }
    };
  });

  const stops = [...visibleStops];

  if (gradientWidthPct < 1) {
    const lastColor = visibleStops[visibleStops.length - 1].color;

    // Add a hard stop at the cutoff
    stops.push({
      position: gradientWidthPct,
      color: lastColor
    });

    // Add a fully transparent stop just after
    stops.push({
      position: gradientWidthPct + 0.0001, // minimal jump to create a hard edge
      color: { ...lastColor, a: 0 }
    });

    // Fully transparent at end
    stops.push({
      position: 1,
      color: { ...lastColor, a: 0 }
    });

    // Optional: also make the start transparent before gradient begins
    stops.unshift({
      position: 0,
      color: { ...visibleStops[0].color, a: 0 }
    });
  }

  return {
    type: "gradient-linear",
    gradientHandlePositions: [
      handleOverride ? { x: 0, y: 0.5 } : { x: 0, y: 0 },
      { x: 1, y: 1 },
      handleOverride ? { x: 0, y: 0 } : { x: 0.5, y: -0.5 }
    ],
    gradientStops: stops
  };
};

export const getFigmaSwatchPaint = (swatch: Swatch) => {
  if (swatch.type === "gradient") {
    return getFigmaGradient(swatch.gradient);
  } else {
    return swatch.solid;
  }
};

export const getPollBarPaint = (value: string | string[], percentage: number) => {
  if (Array.isArray(value)) {
    return getFigmaGradient(value, percentage, true);
  } else {
    return getFigmaGradient([value, value], percentage, true);
  }
};

export const getDayName = (dateString: string  | number) => {
  const date = new Date(dateString);
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayIndex = date.getDay();
  return dayNames[dayIndex];
};

export const getAbbrDayName = (dateString: string  | number) => {
  const dayName = getDayName(dateString);
  return dayName.slice(0, 3);
};

export const formatTime = (dateString: string | number): string => {
  const date = new Date(dateString);

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;

  return `${hours}:${minutes} ${ampm}`;
};

export const formatDate = (dateString: string | number, short: boolean = false) => {
  const date = new Date(dateString);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const abbrDayName = getAbbrDayName(dateString);
  const day = date.getDate();
  const year = date.getFullYear();
  const month = months[date.getMonth()];

  const fullString = `${abbrDayName}, ${month.slice(0, 3)} ${day}, ${year} at ${formatTime(dateString)}`;
  const shortString = `${abbrDayName}, ${formatTime(dateString)}`;

  return short ? shortString : fullString;
};

export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const prettyPercent = (value: number, decimals = 0): string => {
  if (isNaN(value)) return "0%";
  return `${(value * 100).toFixed(decimals)}%`;
};

export const ensureImageIsRenderable = async (image: Image) => {
  const node = figma.createEllipse();
  node.resize(1, 1);
  node.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: image.hash }];
  node.x = -1000;
  node.y = -1000;
  figma.currentPage.appendChild(node);
  await new Promise((res) => setTimeout(res, 5)); // ~5ms usually sufficient
  node.remove();
};