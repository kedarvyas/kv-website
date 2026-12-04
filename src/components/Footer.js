import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { usePalette } from '../theme/ThemeMode';

const Footer = () => {
  const p = usePalette();
  return (
    <Box as="footer" borderTop="1px solid" borderColor={p.border} bg={p.bg}>
      <Flex
        maxW="1120px"
        mx="auto"
        px={{ base: 5, md: 8 }}
        py={6}
        justify="space-between"
        align="center"
        gap={3}
        direction={{ base: 'column', sm: 'row' }}
        fontFamily="mono"
        fontSize="xs"
        color={p.faint}
      >
        <Text>© {new Date().getFullYear()} Kedar Vyas</Text>
        <Text letterSpacing="wide">built on earth by a human</Text>
      </Flex>
    </Box>
  );
};

export default Footer;
