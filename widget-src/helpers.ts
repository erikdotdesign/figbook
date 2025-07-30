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
    try {
      // Average all gradient stops
      const avg = chroma.average(background, "rgb");
      bgColor = avg.hex();
    } catch (e) {
      console.warn("Invalid gradient input:", background);
      return "#000";
    }
  } else {
    bgColor = background;
  }

  try {
    const contrastWithWhite = chroma.contrast(bgColor, "white");
    const contrastWithBlack = chroma.contrast(bgColor, "black");
    return contrastWithWhite >= contrastWithBlack ? "#fff" : "#000";
  } catch (e) {
    console.warn("Invalid background color passed:", background);
    return "#000";
  }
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

// gradient paint typings are off
export const getFigmaGradient = (gradient: SwatchGradient): any => ({
  type: "gradient-linear",
  gradientHandlePositions: [
    { x: 0, y: 0 },
    { x: 1, y: 1 },
    { x: 0.5, y: -0.5 }
  ],
  gradientStops: gradient.map((color, index) => ({
    position: index, color: { ...hexToRgb(color), a: 1 }
  }))
});

export const getFigmaSwatchPaint = (swatch: Swatch) => {
  if (swatch.type === "gradient") {
    return getFigmaGradient(swatch.gradient);
  } else {
    return swatch.solid;
  }
};

export const getDayName = (dateString: string) => {
  const date = new Date(dateString);
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayIndex = date.getDay();
  return dayNames[dayIndex];
};

export const getAbbrDayName = (dateString: string) => {
  const dayName = getDayName(dateString);
  return dayName.slice(0, 3);
};

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;

  return `${hours}:${minutes} ${ampm}`;
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayName = getAbbrDayName(dateString);
  const day = date.getDate();
  const year = date.getFullYear();
  const month = months[date.getMonth()];

  return `${dayName}, ${month.slice(0, 3)} ${day}, ${year} at ${formatTime(dateString)}`;
};