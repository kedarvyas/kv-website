import React from 'react';
import { ChakraProvider, Box, extendTheme, ColorModeScript } from '@chakra-ui/react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import FractalParticleBackground from './components/FractalParticleBackground';
import { ThemeModeProvider, usePalette } from './theme/ThemeMode';

const config = {
  initialColorMode: 'light',
  useSystemColorMode: false,
  disableTransitionOnChange: true,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    mono: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`,
  },
  colors: {
    brand: {
      500: 'rgb(220, 20, 60)',
    },
  },
  styles: {
    global: {
      body: {
        letterSpacing: '-0.005em',
      },
    },
  },
});

const Shell = () => {
  const palette = usePalette();

  return (
    <Box
      position="relative"
      minHeight="100vh"
      bg={palette.bg}
      color={palette.text}
      sx={{
        '::selection': { background: palette.accentSoft },
      }}
    >
      <FractalParticleBackground />
      <Header />
      <Box as="main" position="relative" zIndex={1} pt="64px">
        <MainContent />
      </Box>
      <Box position="relative" zIndex={1}>
        <Footer />
      </Box>
    </Box>
  );
};

function App() {
  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <ThemeModeProvider>
        <Shell />
      </ThemeModeProvider>
    </ChakraProvider>
  );
}

export default App;
