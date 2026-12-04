import React, { useEffect, useRef, useState } from 'react';
import { Box, Heading, Text, Flex, Link, Image, Wrap, WrapItem } from '@chakra-ui/react';
import { ArrowUpRight } from './Icons';
import { usePalette } from '../theme/ThemeMode';

const ProjectCard = ({ project }) => {
  const { title, description, type, technologies, projectUrl, imageUrl, imagePosition = 'center', highlight } = project;
  const p = usePalette();
  const imgRef = useRef(null);
  const [imgReady, setImgReady] = useState(false);

  // Cached images can finish before React attaches onLoad, so check once on mount too.
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setImgReady(true);
  }, []);

  return (
    <Link
      href={projectUrl}
      isExternal
      role="group"
      display="flex"
      flexDirection="column"
      h="100%"
      bg={p.surface}
      borderRadius="2xl"
      border="1px solid"
      borderColor={p.border}
      overflow="hidden"
      transition="transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease"
      _hover={{
        textDecoration: 'none',
        transform: 'translateY(-4px)',
        borderColor: `rgba(${p.accentRgb}, 0.45)`,
        boxShadow: `0 24px 48px -28px rgba(${p.accentRgb}, 0.55)`,
      }}
      _focusVisible={{ outline: `2px solid ${p.accent}`, outlineOffset: '3px' }}
    >
      <Box
        position="relative"
        overflow="hidden"
        bg={p.subtle}
        borderBottom="1px solid"
        borderColor={p.border}
        sx={{
          aspectRatio: '16 / 9',
          // Own stacking context + mask keeps the scaled image clipped cleanly while the card lifts.
          isolation: 'isolate',
          WebkitMaskImage: '-webkit-radial-gradient(white, black)',
        }}
      >
        <Image
          ref={imgRef}
          src={imageUrl}
          alt={`${title} screenshot`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgReady(true)}
          w="100%"
          h="100%"
          objectFit="cover"
          objectPosition={imagePosition}
          opacity={imgReady ? 1 : 0}
          transition="opacity 0.4s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)"
          _groupHover={{ transform: 'scale(1.04)' }}
        />
        <Box
          position="absolute"
          top={3}
          left={3}
          px={2.5}
          py={1}
          borderRadius="full"
          bg={p.surface}
          boxShadow="0 1px 2px rgba(0, 0, 0, 0.08)"
          border="1px solid"
          borderColor={p.border}
          fontFamily="mono"
          fontSize="2xs"
          color={p.text}
          textTransform="lowercase"
        >
          {type}
        </Box>
      </Box>

      <Flex direction="column" flex={1} p={{ base: 5, md: 6 }} gap={3}>
        <Flex justify="space-between" align="center" gap={3}>
          <Heading as="h3" fontSize="xl" fontWeight={700} letterSpacing="-0.025em" color={p.text}>
            {title}
          </Heading>
          <Flex
            flexShrink={0}
            align="center"
            justify="center"
            w="32px"
            h="32px"
            borderRadius="full"
            border="1px solid"
            borderColor={p.border}
            color={p.muted}
            transition="all 0.25s ease"
            _groupHover={{ bg: p.accent, borderColor: p.accent, color: p.onAccent, transform: 'rotate(45deg)' }}
          >
            <ArrowUpRight size="15px" />
          </Flex>
        </Flex>

        {highlight && (
          <Text fontFamily="mono" fontSize="xs" color={p.accent} fontWeight={500}>
            {highlight}
          </Text>
        )}

        <Text color={p.muted} fontSize="sm" lineHeight={1.75}>
          {description}
        </Text>

        <Wrap spacing={1.5} mt="auto" pt={2}>
          {technologies?.map((tech) => (
            <WrapItem key={tech}>
              <Box
                px={2}
                py={0.5}
                borderRadius="md"
                bg={p.subtle}
                fontFamily="mono"
                fontSize="2xs"
                color={p.muted}
              >
                {tech}
              </Box>
            </WrapItem>
          ))}
        </Wrap>
      </Flex>
    </Link>
  );
};

export default ProjectCard;
