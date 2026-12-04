import React, { useRef } from 'react';
import {
  Box, Flex, Text, Link, IconButton, VStack, HStack, Drawer, DrawerBody, DrawerOverlay,
  DrawerContent, DrawerCloseButton, useDisclosure,
} from '@chakra-ui/react';
import { HamburgerIcon, MoonIcon, SunIcon } from '@chakra-ui/icons';
import { useThemeMode, usePalette } from '../theme/ThemeMode';
import { GithubIcon, LinkedInIcon, EmailIcon } from './Icons';

const NAV = [
  { label: 'about', href: '#about' },
  { label: 'projects', href: '#projects' },
  { label: 'contact', href: '#contact' },
];

const MinimalIcon = (props) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...props}>
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 1v3M12 20v3M1 12h3M20 12h3" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const Header = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const btnRef = useRef();
  const { themeMode, cycleTheme } = useThemeMode();
  const p = usePalette();

  const themeIcon = themeMode === 'light' ? <SunIcon /> : themeMode === 'dark' ? <MoonIcon /> : <MinimalIcon />;
  const nextThemeLabel = themeMode === 'light' ? 'dark' : themeMode === 'dark' ? 'minimal' : 'light';

  const socials = [
    { label: 'GitHub', href: 'https://github.com/kedarvyas', Icon: GithubIcon },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kedarvyas/', Icon: LinkedInIcon },
    { label: 'Email', href: 'mailto:kedar.m.vyas@gmail.com', Icon: EmailIcon },
  ];

  const iconLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    w: '36px',
    h: '36px',
    borderRadius: 'full',
    color: p.muted,
    transition: 'all 0.2s',
    _hover: { color: p.accent, bg: p.accentSoft },
  };

  return (
    <Box
      as="header"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={50}
      bg={p.headerBg}
      backdropFilter="saturate(180%) blur(14px)"
      borderBottom="1px solid"
      borderColor={p.border}
    >
      <Flex
        justify="space-between"
        align="center"
        maxW="1120px"
        mx="auto"
        h="64px"
        px={{ base: 4, md: 8 }}
      >
        <Link
          href="#top"
          _hover={{ textDecoration: 'none' }}
          display="flex"
          alignItems="center"
          gap={2}
          aria-label="Kedar Vyas, back to top"
        >
          <Text fontSize="xl" fontWeight={900} letterSpacing="-0.04em" color={p.text}>
            kv
          </Text>
          <Box w="6px" h="6px" borderRadius="full" bg={p.accent} mt="6px" />
        </Link>

        {/* Desktop */}
        <HStack spacing={1} display={{ base: 'none', md: 'flex' }}>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              px={3}
              py={1.5}
              fontFamily="mono"
              fontSize="sm"
              color={p.muted}
              borderRadius="full"
              transition="all 0.2s"
              _hover={{ color: p.text, bg: p.subtle, textDecoration: 'none' }}
            >
              {item.label}
            </Link>
          ))}
          <Box w="1px" h="20px" bg={p.border} mx={3} />
          {socials.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              isExternal={!href.startsWith('mailto')}
              aria-label={label}
              {...iconLinkStyle}
            >
              <Icon size="18px" />
            </Link>
          ))}
          <IconButton
            aria-label={`Switch to ${nextThemeLabel} theme`}
            icon={themeIcon}
            onClick={cycleTheme}
            variant="ghost"
            size="sm"
            borderRadius="full"
            color={p.muted}
            _hover={{ color: p.accent, bg: p.accentSoft }}
            ml={1}
          />
        </HStack>

        {/* Mobile */}
        <HStack spacing={1} display={{ base: 'flex', md: 'none' }}>
          <IconButton
            aria-label={`Switch to ${nextThemeLabel} theme`}
            icon={themeIcon}
            onClick={cycleTheme}
            variant="ghost"
            borderRadius="full"
            color={p.muted}
          />
          <IconButton
            ref={btnRef}
            icon={<HamburgerIcon />}
            onClick={onOpen}
            variant="ghost"
            borderRadius="full"
            color={p.text}
            aria-label="Open menu"
          />
        </HStack>
      </Flex>

      <Drawer isOpen={isOpen} placement="right" onClose={onClose} finalFocusRef={btnRef} size="full">
        <DrawerOverlay />
        <DrawerContent bg={p.bg} color={p.text}>
          <DrawerCloseButton size="lg" mt={2} />
          <DrawerBody display="flex" alignItems="center" justifyContent="center">
            <VStack spacing={10}>
              <VStack spacing={5}>
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    fontSize="3xl"
                    fontWeight={800}
                    letterSpacing="-0.03em"
                    _hover={{ color: p.accent, textDecoration: 'none' }}
                  >
                    {item.label}.
                  </Link>
                ))}
              </VStack>
              <HStack spacing={3}>
                {socials.map(({ label, href, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    isExternal={!href.startsWith('mailto')}
                    aria-label={label}
                    onClick={onClose}
                    {...iconLinkStyle}
                    w="52px"
                    h="52px"
                    border="1px solid"
                    borderColor={p.border}
                  >
                    <Icon size="22px" />
                  </Link>
                ))}
              </HStack>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default Header;
