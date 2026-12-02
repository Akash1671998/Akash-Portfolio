import { createContext, useContext } from 'react';

export const ColorModeContext = createContext({
  mode: 'dark',
  toggleMode: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);
