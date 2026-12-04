import React, { useEffect, useState } from 'react';
import { Box, Text, Link, Image, Grid, GridItem, HStack, Flex } from '@chakra-ui/react';
import NetworkAnimation from './NetworkAnimation';
import { Reveal } from './Section';
import { ArrowDown } from './Icons';
import { usePalette, prefersReducedMotion } from '../theme/ThemeMode';

const FULL_TEXT = "Hey, I'm Kedar...";

const useTypewriter = (text, speed = 140) => {
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? text : ''));
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return typed;
};

const Hero = () => {
  const p = usePalette();
  const typed = useTypewriter(FULL_TEXT);

  const buttonBase = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 2,
    h: '46px',
    px: 6,
    borderRadius: 'full',
    fontWeight: 600,
    fontSize: 'md',
    transition: 'all 0.2s ease',
    _hover: { textDecoration: 'none', transform: 'translateY(-1px)' },
  };

  return (
    <Box
      id="top"
      as="section"
      maxW="1120px"
      mx="auto"
      px={{ base: 5, md: 8 }}
      pt={{ base: 12, md: 20 }}
      pb={{ base: 12, md: 16 }}
      minH={{ md: 'calc(100vh - 64px)' }}
      display="flex"
      alignItems="center"
    >
      <Grid templateColumns={{ base: '1fr', md: '7fr 5fr' }} gap={{ base: 14, md: 12 }} alignItems="center" w="100%">
        <GridItem>
          <Reveal>
            <HStack
              display="inline-flex"
              spacing={2}
              px={3}
              py={1.5}
              mb={7}
              borderRadius="full"
              border="1px solid"
              borderColor={p.border}
              bg={p.surface}
              fontFamily="mono"
              fontSize="xs"
              color={p.muted}
            >
              <Box position="relative" w="8px" h="8px">
                <Box
                  position="absolute"
                  inset={0}
                  borderRadius="full"
                  bg={p.accent}
                  sx={{
                    '@media (prefers-reduced-motion: no-preference)': {
                      animation: 'kv-pulse 2s ease-out infinite',
                    },
                  }}
                />
                <Box position="absolute" inset={0} borderRadius="full" bg={p.accent} />
              </Box>
              <Text as="span">software engineer · washington, dc</Text>
            </HStack>

            <Text
              as="h1"
              fontSize={{ base: '4xl', sm: '5xl', md: '6xl' }}
              fontWeight={800}
              letterSpacing="-0.045em"
              lineHeight={1.05}
              color={p.text}
              minH={{ base: '1.1em' }}
              aria-label={FULL_TEXT}
            >
              <span aria-hidden="true">
                {typed}
                <Box as="span" color={p.accent} fontWeight={400} sx={{ animation: 'blink 1s step-end infinite' }}>
                  |
                </Box>
              </span>
            </Text>

            <Text mt={6} fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.7} color={p.muted} maxW="34rem">
              I'm a software engineer from Nashville, Tennessee, now based in Washington, DC. I enjoy learning,
              building, and exploring new technologies. Currently building{' '}
              <Text as="span" color={p.text} fontWeight={600}>AI at Booz Allen Hamilton</Text>.
              University of Tennessee alumnus.
            </Text>

            <Flex mt={9} gap={3} wrap="wrap">
              <Link
                href="mailto:kedar.m.vyas@gmail.com"
                {...buttonBase}
                bg={p.accent}
                color={p.onAccent}
                boxShadow={`0 8px 24px -10px rgba(${p.accentRgb}, 0.7)`}
                _hover={{ ...buttonBase._hover, boxShadow: `0 12px 28px -10px rgba(${p.accentRgb}, 0.8)` }}
              >
                get in touch
              </Link>
              <Link
                href="#projects"
                {...buttonBase}
                border="1px solid"
                borderColor={p.border}
                bg={p.surface}
                color={p.text}
                _hover={{ ...buttonBase._hover, borderColor: p.accent, color: p.accent }}
              >
                see projects <ArrowDown size="16px" />
              </Link>
            </Flex>

            <Link
              href="mailto:kedar.m.vyas@gmail.com"
              display="inline-block"
              mt={5}
              fontFamily="mono"
              fontSize="sm"
              color={p.faint}
              _hover={{ color: p.accent }}
            >
              kedar.m.vyas@gmail.com
            </Link>
          </Reveal>
        </GridItem>

        <GridItem display="flex" justifyContent={{ base: 'center', md: 'flex-end' }}>
          <Reveal delay={0.15} position="relative" w={{ base: '260px', sm: '300px', md: '340px' }} h={{ base: '260px', sm: '300px', md: '340px' }}>
            {/* network halo behind the photo */}
            <Box position="absolute" inset={{ base: '-36px', md: '-56px' }} zIndex={0}>
              <NetworkAnimation />
            </Box>
            <Box
              position="relative"
              zIndex={1}
              w="100%"
              h="100%"
              p="4px"
              borderRadius="28px"
              bgGradient={`linear(160deg, ${p.accent}, ${p.text})`}
              boxShadow={`0 30px 60px -30px rgba(${p.accentRgb}, 0.55)`}
              transform="rotate(2deg)"
              transition="transform 0.4s ease"
              _hover={{ transform: 'rotate(0deg) scale(1.01)' }}
              // Keep the tilted photo on its own layer so the animated network behind it can't make its edges shimmer.
              sx={{ willChange: 'transform', backfaceVisibility: 'hidden' }}
            >
              <Box
                w="100%"
                h="100%"
                borderRadius="24px"
                overflow="hidden"
                bg={p.subtle}
                sx={{ isolation: 'isolate', WebkitMaskImage: '-webkit-radial-gradient(white, black)' }}
              >
                <Image src="/image.jpg" alt="Kedar Vyas" objectFit="cover" w="100%" h="100%" />
              </Box>
            </Box>
          </Reveal>
        </GridItem>
      </Grid>
    </Box>
  );
};

export default Hero;
