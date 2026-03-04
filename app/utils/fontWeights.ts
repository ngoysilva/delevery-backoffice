// Utility types for Matter font weights
export type FontWeight = 300 | 400 | 500 | 600 | 700 | 800 | 900;

export type FontWeightName = 
  | 'light'
  | 'regular'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'heavy'
  | 'black';

// Map font weight names to numeric values
export const fontWeightMap: Record<FontWeightName, FontWeight> = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  heavy: 800,
  black: 900,
};

// Tailwind font weight classes
export const tailwindFontWeights: Record<FontWeightName, string> = {
  light: 'font-light',
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  heavy: 'font-extrabold',
  black: 'font-black',
};

// Helper function to get font weight value
export function getFontWeight(name: FontWeightName): FontWeight {
  return fontWeightMap[name];
}

// Helper function to get Tailwind class
export function getFontWeightClass(name: FontWeightName): string {
  return tailwindFontWeights[name];
}
