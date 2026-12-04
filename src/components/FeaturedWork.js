import React from 'react';
import { SimpleGrid, Text } from '@chakra-ui/react';
import ProjectCard from './ProjectCard';
import Section, { Reveal } from './Section';
import { usePalette } from '../theme/ThemeMode';

const FeaturedWork = () => {
  const p = usePalette();
  const projects = [
    {
      title: 'Sanctum',
      highlight: 'live on the App Store',
      description: 'A multi-tenant b2b SaaS for membership organizations, now live on the App Store. Members carry a QR membership pass in the iOS app, while staff run check-in, families, announcements, and payment tracking from a web dashboard. Built on Supabase Postgres with row-level security, with OTA updates and phone-OTP sign-in.',
      imageUrl: '/sanctum-mockup.jpg',
      type: 'Full-Stack SaaS',
      technologies: ['React Native', 'Expo', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Twilio'],
      projectUrl: 'https://sanctumcommunity.com/'
    },
    {
      title: 'Flight Deck',
      highlight: '2,000+ installs · 270k+ session loads',
      description: 'A Claude Code plugin that puts a spaceship-style readout above the prompt: context fill with NOMINAL / CAUTION / ALERT states, token I/O, tool count, and elapsed time. Published to the Claude plugin directory, where it has passed 2,000 installs and 270,000 session loads with zero errors and no promotion. Built with no network, filesystem, or process access to pass the directory\'s static security review.',
      imageUrl: '/flight-deck.png',
      type: 'Developer Tool',
      technologies: ['TypeScript', 'Claude Code', 'GitHub Actions'],
      projectUrl: 'https://github.com/kedarvyas/claude-flight-deck'
    },
    {
      title: 'Third Places',
      highlight: '54,818 places · 10 metros · 60 fps',
      description: 'An interactive 3D map of public gathering spaces (parks, plazas, libraries, cafés, markets) across 10 US metros. A Python pipeline turns OpenStreetMap extracts into 54,818 places aggregated on an H3 hex grid, served as lazy-loaded tiles and rendered with deck.gl at 60 fps.',
      imageUrl: '/third-places.jpg',
      type: 'Data Visualization',
      technologies: ['Python', 'OpenStreetMap', 'H3', 'deck.gl', 'MapLibre GL', 'TypeScript', 'Vite'],
      projectUrl: 'https://web-eight-inky-e4c5mo34cu.vercel.app/'
    },
    {
      title: 'World Cup 2026 Predictor',
      highlight: '0.871 log-loss vs. 0.895 baseline',
      description: 'ML forecaster for the 48-team 2026 World Cup: an Elo-fed logistic regression and a Dixon-Coles goals model drive a 10,000-run Monte Carlo of the tournament, beating an Elo baseline on 4,533 held-out matches (0.871 vs. 0.895 log-loss). All 144 forecasts were SHA-256-locked before kickoff and graded live on a dashboard as matches were played.',
      imageUrl: '/world-cup-predictor.jpg',
      type: 'Machine Learning',
      technologies: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'SciPy', 'Streamlit', 'Matplotlib', 'Seaborn'],
      projectUrl: 'https://github.com/kedarvyas/WorldCupPredictor'
    },
    {
      title: 'FPL League Hub',
      highlight: '~49 → 4 upstream calls per page',
      description: 'A live companion app for a Fantasy Premier League head-to-head league: live matchups with provisional bonus, standings, player pages, and a transfer planner. Moving per-manager requests into Supabase Edge Functions cut upstream API calls per page from ~49 to 4 and got past the FPL API\'s firewall. Covered by 218 tests.',
      imageUrl: '/fpl-league-hub.jpg',
      imagePosition: 'top',
      type: 'Web Application',
      technologies: ['React', 'TypeScript', 'Supabase Edge Functions', 'Deno', 'Tailwind CSS'],
      projectUrl: 'https://tacticosfplhub.netlify.app/'
    },
    {
      title: 'Draft XI',
      highlight: '5,759 players · daily puzzle',
      description: 'A daily football draft browser game: spin for a position, sign real players against a hidden budget, then see their prices and ratings revealed. Node data pipelines merge FotMob ratings and Transfermarkt valuations for 5,759 players.',
      imageUrl: '/draft-xi.jpg',
      imagePosition: 'top',
      type: 'Browser Game',
      technologies: ['JavaScript', 'Node.js', 'HTML & CSS', 'Netlify'],
      projectUrl: 'https://drafteleven.netlify.app/'
    },
    {
      title: 'InfiWiki',
      description: 'An infinite-scroll Wikipedia reader that lets you discover and read random Wikipedia articles endlessly. Search for topics, filter by categories, or keep scrolling through a curated stream of knowledge.',
      imageUrl: '/infiwiki.jpg',
      imagePosition: 'top',
      type: 'Web Application',
      technologies: ['Next.js 15', 'React 19', 'TypeScript', 'TanStack Query', 'Tailwind CSS'],
      projectUrl: 'https://infiwiki.netlify.app/'
    },
    {
      title: 'Pulse Finance',
      description: 'A native iOS personal finance tracker that helps users monitor their financial health by connecting bank accounts, tracking transactions, and analyzing spending patterns in real-time.',
      imageUrl: '/pulse.jpg',
      type: 'iOS App',
      technologies: ['SwiftUI', 'SwiftData', 'Firebase', 'Plaid API'],
      projectUrl: 'https://github.com/kedarvyas/PulseFinance'
    },
  ];

  return (
    <Section
      id="projects"
      index="02"
      title="projects."
      aside={
        <Text fontFamily="mono" fontSize="sm" color={p.faint}>
          {String(projects.length).padStart(2, '0')} selected
        </Text>
      }
    >
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 6, md: 7 }}>
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 0.08} h="100%">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </SimpleGrid>
    </Section>
  );
};

export default FeaturedWork;