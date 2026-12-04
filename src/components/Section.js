import React, { useEffect, useRef, useState } from 'react';
import { Box, Flex, Heading, Text } from '@chakra-ui/react';
import { usePalette, prefersReducedMotion } from '../theme/ThemeMode';

// One shared, rAF-throttled scroll check for every pending reveal. Anything whose top is above 94% of
// the viewport height is shown, including content a fast scroll or anchor jump skipped past entirely.
const pending = new Map();
let scheduled = false;

const check = () => {
  scheduled = false;
  const limit = window.innerHeight * 0.94;
  pending.forEach((show, el) => {
    if (el.getBoundingClientRect().top < limit) {
      pending.delete(el);
      show();
    }
  });
  if (pending.size === 0) {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  }
};

function schedule() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(check);
  }
}

const watch = (el, show) => {
  if (pending.size === 0) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
  }
  pending.set(el, show);
  schedule();
  return () => pending.delete(el);
};

// Fades content up once, the first time it scrolls into view. The animation itself is a plain CSS
// transition on opacity/transform (see .kv-reveal in index.css), so nothing re-renders per frame
// and React StrictMode's double mount can't restart it.
export const Reveal = ({ children, delay = 0, ...rest }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (shown) return undefined;
    return watch(ref.current, () => setShown(true));
  }, [shown]);

  return (
    <Box
      ref={ref}
      className={shown ? 'kv-reveal is-in' : 'kv-reveal'}
      style={{ transitionDelay: `${delay}s` }}
      {...rest}
    >
      {children}
    </Box>
  );
};

// Section wrapper: numbered mono label + the site's lowercase "heading." style.
const Section = ({ id, index, title, aside, children, ...rest }) => {
  const p = usePalette();
  return (
    <Box
      as="section"
      id={id}
      maxW="1120px"
      mx="auto"
      px={{ base: 5, md: 8 }}
      py={{ base: 16, md: 24 }}
      scrollMarginTop="72px"
      {...rest}
    >
      <Reveal>
        <Flex align="baseline" justify="space-between" mb={{ base: 8, md: 12 }} gap={4}>
          <Flex align="baseline" gap={4}>
            <Text fontFamily="mono" fontSize="sm" color={p.accent} fontWeight={500}>
              {index}
            </Text>
            <Heading
              as="h2"
              fontSize={{ base: '3xl', md: '4xl' }}
              fontWeight={800}
              letterSpacing="-0.035em"
              color={p.text}
            >
              {title}
            </Heading>
          </Flex>
          {aside}
        </Flex>
      </Reveal>
      {children}
    </Box>
  );
};

export default Section;
