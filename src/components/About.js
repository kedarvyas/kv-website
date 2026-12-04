import React from 'react';
import { Box, Text, Grid, GridItem, Wrap, WrapItem } from '@chakra-ui/react';
import Section, { Reveal } from './Section';
import { usePalette } from '../theme/ThemeMode';

const Strong = ({ children }) => {
  const p = usePalette();
  return (
    <Text as="span" color={p.text} fontWeight={600}>
      {children}
    </Text>
  );
};

const Accent = ({ children }) => {
  const p = usePalette();
  return (
    <Text as="span" color={p.accent} fontWeight={600}>
      {children}
    </Text>
  );
};

const technologies = [
  'Python', 'TypeScript', 'Java',
  'React & Next.js', 'Angular', 'C++',
  'PostgreSQL', 'Kubernetes & Terraform', 'Unity', 'Agentic AI & MCP',
];

const facts = [
  { value: '4.5', label: 'years of experience' },
  { value: 'SWE II', label: 'AI · Booz Allen Hamilton' },
  { value: 'Artemis II', label: 'supported via ATLAS' },
];

const About = () => {
  const p = usePalette();

  return (
    <Section id="about" index="01" title="about me.">
      <Grid templateColumns={{ base: '1fr', md: '7fr 5fr' }} gap={{ base: 10, md: 16 }}>
        <GridItem>
          <Reveal>
            <Box fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.8} color={p.muted} sx={{ '& > p + p': { mt: 5 } }}>
              <Text>
                I am a passionate <Strong>Software Engineer</Strong> with 4.5 years of experience. Currently at{' '}
                <Accent>Booz Allen Hamilton</Accent> as a <Strong>Software Engineer II, Artificial Intelligence</Strong>,
                working across AI tooling, Kubernetes platform infrastructure, and digital twin applications. Previously at{' '}
                <Accent>L3Harris Technologies</Accent> on the <Accent>Advanced Tracking and Launch Analysis System (ATLAS)</Accent>,
                the U.S. Space Force platform used to deliver space domain awareness for NASA's <Accent>Artemis II</Accent> lunar mission.
              </Text>
              <Text>
                On the side I'm building <Accent>Sanctum</Accent>, a b2b SaaS platform helping organizations streamline
                membership & engagement, now live on the App Store. If your organization could use it, I'd love to chat.
              </Text>
              <Text>
                Lately I've also been shipping developer tools and data projects, like <Accent>Flight Deck</Accent>, a
                Claude Code plugin with 2,000+ installs, and <Accent>Third Places</Accent>, a 3D map of public gathering
                spaces across 10 US metros.
              </Text>
              <Text>
                Outside of work, I'm passionate about staying active through weight-lifting, playing soccer,
                snowboarding, and hiking.
              </Text>
            </Box>
          </Reveal>
        </GridItem>

        <GridItem>
          <Reveal delay={0.1}>
            <Grid templateColumns="repeat(3, 1fr)" gap={3} mb={6}>
              {facts.map((f) => (
                <Box
                  key={f.label}
                  p={4}
                  borderRadius="xl"
                  border="1px solid"
                  borderColor={p.border}
                  bg={p.surface}
                >
                  <Text fontSize={{ base: 'md', md: 'lg' }} fontWeight={800} letterSpacing="-0.03em" color={p.text} lineHeight={1.2}>
                    {f.value}
                  </Text>
                  <Text mt={1} fontSize="xs" color={p.faint} lineHeight={1.4}>
                    {f.label}
                  </Text>
                </Box>
              ))}
            </Grid>

            <Box p={6} borderRadius="2xl" border="1px solid" borderColor={p.border} bg={p.surface}>
              <Text fontFamily="mono" fontSize="xs" color={p.faint} textTransform="lowercase" mb={4}>
                tech I have been working with
              </Text>
              <Wrap spacing={2}>
                {technologies.map((tech) => (
                  <WrapItem key={tech}>
                    <Box
                      px={3}
                      py={1.5}
                      borderRadius="full"
                      bg={p.subtle}
                      border="1px solid"
                      borderColor={p.border}
                      fontSize="sm"
                      fontWeight={500}
                      color={p.text}
                      transition="all 0.2s"
                      _hover={{ borderColor: p.accent, color: p.accent }}
                    >
                      {tech}
                    </Box>
                  </WrapItem>
                ))}
              </Wrap>
            </Box>
          </Reveal>
        </GridItem>
      </Grid>
    </Section>
  );
};

export default About;
