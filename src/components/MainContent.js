import React from 'react';
import { Box } from '@chakra-ui/react';
import Hero from './Hero';
import About from './About';
import FeaturedWork from './FeaturedWork';
import Contact from './Contact';

const MainContent = () => (
  <Box>
    <Hero />
    <About />
    <FeaturedWork />
    <Contact />
  </Box>
);

export default MainContent;
