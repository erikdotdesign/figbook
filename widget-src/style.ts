import chroma from "chroma-js";

const lightTextBase = "#000000";
const darkTextBase = "#ffffff";

const getTranslucentColor = (base: string, alpha: number) => {
  return chroma(base).alpha(alpha).hex();
}

export const lightThemeColors = {
  primary: "#1E1E1E",
  gray: "#6E6E6E",
  bg: {
    z0: "#ffffff",
    z1: "#F7F7F7",
    z2: "#EFEFEF",
    z3: "#E6E6E6",
    glass: getTranslucentColor("#000000", 0.1)
  },
  border: {
    z0: "#EBEBEB",
    z1: "#E3E3E3",
    z2: "#DCDCDC",
    z3: "#D4D4D4",
    glass: getTranslucentColor("#000000", 0.1)
  },
  shadow: {
    light: getTranslucentColor("#000000", 0.06),
    medium: getTranslucentColor("#000000", 0.08)
  },
  blue: "#0288D1",
  green: "#2E7D32",
  yellow: "#ED6C02",
  red: "#D32F2F",
  purple: "#8E24AA",
  hover: {
    primary: "#121212",
    gray: "#5A5A5A",
    blue: "#026FA8",
    green: "#256628",
    yellow: "#C65A02",
    red: "#AB2727",
    purple: "#691B7E",
    glass: getTranslucentColor("#000000", 0.2)
  },
  text: {
    base: lightTextBase,
    light: getTranslucentColor(lightTextBase, 0.75),
    lighter: getTranslucentColor(lightTextBase, 0.5),
    baseOnPrimary: darkTextBase
  }
}

export const darkThemeColors = {
  primary: "#F7F7F7",
  secondary: "#B0B0B0",
  bg: {
    z0: "#121212",
    z1: "#1E1E1E",
    z2: "#2A2A2A",
    z3: "#363636",
    glass: getTranslucentColor("#ffffff", 0.1)
  },
  border: {
    z0: "#252525",
    z1: "#303030",
    z2: "#3B3B3B",
    z3: "#464646",
    glass: getTranslucentColor("#ffffff", 0.1)
  },
  shadow: {
    light: getTranslucentColor("#ffffff", 0.04),
    medium: getTranslucentColor("#ffffff", 0.05)
  },
  blue: "#29B6F6",
  green: "#66BB6A",
  yellow: "#FFB74D",
  red: "#EF5350",
  purple: "#BA68C8",
  hover: {
    primary: "#ffffff",
    gray: "#C2C2C2",
    blue: "#4FC3F7",
    green: "#81C784",
    yellow: "#FFCC80",
    red: "#E57373",
    purple: "#CC8FD6",
    glass: getTranslucentColor("#ffffff", 0.2)
  },
  text: {
    base: darkTextBase,
    light: getTranslucentColor(darkTextBase, 0.75),
    lighter: getTranslucentColor(darkTextBase, 0.5),
    baseOnPrimary: lightTextBase
  }
}

export const getThemedStyle = (theme: "light" | "dark") => ({
  theme: theme,
  color: theme === "light" ? lightThemeColors : darkThemeColors,
  spacing: {
    xSmall: 8,
    small: 12,
    shmedium: 16,
    medium: 24,
    large: 32,
    xLarge: 56
  },
  padding: {
    small: 16,
    shmedium: 24,
    medium: 32,
    large: 56,
    xLarge: 64
  },
  fontFamily: {
    sansSerif: "Inter",
    mono: "IBM Plex Mono"
  },
  fontSize: {
    small: 16,
    medium: 24,
    large: 32,
  },
  lineHeight: {
    small: 24,
    medium: 32,
    large: 48
  },
  fontWeight: <Record<"normal" | "medium" | "semiBold" | "bold", WidgetJSX.FontWeightNumerical>> {
    normal: 400,
    medium: 500,
    semiBold: 600,
    bold: 700
  },
  cornerRadius: {
    small: 8,
    medium: 16,
    large: 32,
    xLarge: 64
  },
  strokeWidth: {
    medium: 2
  }
});

export type ThemedStyle = ReturnType<typeof getThemedStyle>;