import React from 'react';
import { Box, Text, Heading, Flex, Link } from '@chakra-ui/react';
import { Reveal } from './Section';
import { GithubIcon, LinkedInIcon, ArrowUpRight } from './Icons';
import { usePalette } from '../theme/ThemeMode';

const Contact = () => {
  const p = usePalette();

  const pill = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 2,
    h: '44px',
    px: 5,
    borderRadius: 'full',
    border: '1px solid',
    borderColor: p.border,
    bg: p.surface,
    color: p.text,
    fontWeight: 500,
    fontSize: 'sm',
    transition: 'all 0.2s',
    _hover: { textDecoration: 'none', borderColor: p.accent, color: p.accent },
  };

  return (
    <Box
      as="section"
      id="contact"
      maxW="1120px"
      mx="auto"
      px={{ base: 5, md: 8 }}
      pt={{ base: 4, md: 8 }}
      pb={{ base: 20, md: 28 }}
      scrollMarginTop="72px"
    >
      <Reveal>
        <Box
          position="relative"
          overflow="hidden"
          borderRadius="3xl"
          border="1px solid"
          borderColor={p.border}
          bg={p.surface}
          px={{ base: 6, md: 14 }}
          py={{ base: 12, md: 16 }}
        >
          <Box
            position="absolute"
            top="-40%"
            right="-10%"
            w="420px"
            h="420px"
            borderRadius="full"
            bg={`radial-gradient(circle, rgba(${p.accentRgb}, 0.18), transparent 65%)`}
            pointerEvents="none"
          />
          <Text fontFamily="mono" fontSize="sm" color={p.accent} mb={3}>
            03
          </Text>
          <Heading as="h2" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={800} letterSpacing="-0.04em" color={p.text}>
            let's talk.
          </Heading>
          <Text mt={4} maxW="32rem" fontSize={{ base: 'md', md: 'lg' }} color={p.muted} lineHeight={1.7}>
            Have a project, a question about Sanctum, or just want to talk shop? My inbox is open.
          </Text>
          <Flex mt={8} gap={3} wrap="wrap" position="relative">
            <Link
              href="mailto:kedar.m.vyas@gmail.com"
              {...pill}
              bg={p.accent}
              borderColor={p.accent}
              color={p.onAccent}
              fontWeight={600}
              _hover={{ textDecoration: 'none', transform: 'translateY(-1px)' }}
            >
              kedar.m.vyas@gmail.com <ArrowUpRight size="15px" />
            </Link>
            <Link href="https://www.linkedin.com/in/kedarvyas/" isExternal {...pill}>
              <LinkedInIcon size="15px" /> LinkedIn
            </Link>
            <Link href="https://github.com/kedarvyas" isExternal {...pill}>
              <GithubIcon size="15px" /> GitHub
            </Link>
          </Flex>
        </Box>
      </Reveal>
    </Box>
  );
};

export default Contact;
