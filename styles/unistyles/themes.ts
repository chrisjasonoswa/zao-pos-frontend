const globalMargin = {
  sm: 15,
  md: 25,
  lg: 30,
  xl: 50
}

export const colors = {
  primary: {
    main: "#025CCA",
    light: ""
  },
  black: {
    darker: "#0F0F0F",
    dark: "#2C2C2C",
    main: "#5D5D5D",
  },
  white: {
    darkest: "#AFAFAF",
    darker: "#E4E4E4",
    dark: "#F3F3F3",
    darkTransparent: "#F3F3F3",
    main: "#FFFFFF",
    
  },
  error: {
    DEFAULT: "#E73D3D"
  },
  utils: {
    setPrimaryLight: (mainColor: string) =>{
      switch(mainColor) {
        case "#025CCA":
          return "#DCEEFE"
        case "#02A86B":
          return "#DCFEEA"
        default:
          return "#DCEEFE"
      }
    },
    setDarkTransparent: (hex: string, alpha: number = 0.7): string => {
      // Remove the hash at the start if it's there
      hex = hex.replace(/^#/, '');
    
      // Ensure the hex color is in 6 digits format
      if (hex.length !== 6) {
        throw new Error('Invalid HEX color. Ensure it is a 6-digit hex code.');
      }
    
      // Parse the hex color string into RGB components
      const r = parseInt(hex.substr(0, 2), 16);
      const g = parseInt(hex.substr(2, 2), 16);
      const b = parseInt(hex.substr(4, 2), 16);
    
      // Return the rgba color string
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    },
  },

}
colors.primary.light = colors.utils.setPrimaryLight(colors.primary.main);
colors.white.darkTransparent = colors.utils.setDarkTransparent(colors.white.dark);

const font = {
  pthin: "Inter-Thin",
  pextralight: "Inter-ExtraLight",
  plight: "Inter-Light",
  pregular: "Inter-Regular",
  pmedium: "Inter-Medium",
  psemibold: "Inter-SemiBold",
  pbold: "Inter-Bold",
  pextrabold: "Inter-ExtraBold",
  pblack: "Inter-Black",
}

const baseFontSize = 16;
const fontSizes = {
  normal: baseFontSize,
  subNormal: baseFontSize * 0.9,
  heading: baseFontSize *1.4,
  subHeading: baseFontSize * 1.3,
  title: baseFontSize * 1.8,
  subTitle: baseFontSize * 1.7,

}

export const lightTheme = {
  fonts: font,
  fontSizes: {... fontSizes},
  colors: colors,
  margins: globalMargin
} as const


