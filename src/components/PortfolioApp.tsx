'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Flame,
  GitFork,
  Github,
  Globe,
  Image as ImageIcon,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  CP_PLATFORMS,
  EXPERIENCES,
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type AchievementItem,
  type CertificateItem,
  type CPPlatformKey,
  type ProjectItem,
} from '@/data/portfolioData';
import { SmoothScroll } from './SmoothScroll';
import { CustomCursor } from './CustomCursor';
import { Navbar } from './Navbar';
import { ProjectVisual } from './ProjectVisual';
import { ProjectDrawer } from './ProjectDrawer';
import { RatingChart, type RatingPoint } from './RatingChart';
import { CertificateCardVisual } from './CertificateCardVisual';
import { CertificateModal } from './CertificateModal';
import { HeroMultiplayerCursors } from './HeroMultiplayerCursors';
import {
  SplitText,
  RevealRule,
  SlideIn,
  ScrollScrubBand,
  EyebrowReveal,
  ScrubOpacityText,
  CurtainReveal,
  Tilt3DCard,
  FlipCard3D,
  RollCounter,
} from './ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

interface LeetCodeData {
  handle: string;
  rating: number;
  peak: number;
  badge: string;
  topPercentage: string;
  globalRanking: string;
  profileRanking: string;
  attendedContestsCount: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  history: RatingPoint[];
  source: 'live' | 'snapshot';
}

interface CodeChefData {
  handle: string;
  rating: number | null;
  highestRating: number | null;
  stars: string | null;
  globalRank: string | null;
  countryRank: string | null;
  totalSolved: number | null;
  contests: number | null;
  source: 'live' | 'unavailable';
}

interface GFGData {
  handle: string;
  codingScore: number | null;
  totalSolved: number | null;
  currentStreak: number | null;
  maxStreak: number | null;
  instituteRank: string | null;
  schoolSolved: number | null;
  basicSolved: number | null;
  easySolved: number | null;
  mediumSolved: number | null;
  hardSolved: number | null;
  source: 'live' | 'unavailable';
}

interface CodeforcesData {
  handle: string;
  rating: number | null;
  maxRating: number | null;
  rank: string | null;
  maxRank: string | null;
  contests: number | null;
  totalSolved: number | null;
  contribution: number | null;
  history: RatingPoint[];
  source: 'live' | 'unavailable';
}

interface GitHubData {
  publicRepos: number;
  followers: number;
  following: number;
  source: 'live' | 'snapshot';
}

const DEFAULT_LEETCODE: LeetCodeData = {
  handle: 'dinesh2047',
  rating: PROFILE.stats.leetcodeRating,
  peak: PROFILE.stats.leetcodePeak,
  badge: PROFILE.stats.leetcodeBadge,
  topPercentage: PROFILE.stats.leetcodeTopPct,
  globalRanking: PROFILE.stats.leetcodeGlobalRank,
  profileRanking: PROFILE.stats.leetcodeProfileRank,
  attendedContestsCount: PROFILE.stats.leetcodeContests,
  totalSolved: PROFILE.stats.totalSolved,
  easySolved: PROFILE.stats.easySolved,
  mediumSolved: PROFILE.stats.mediumSolved,
  hardSolved: PROFILE.stats.hardSolved,
  history: [],
  source: 'snapshot',
};

const DEFAULT_CODECHEF: CodeChefData = {
  handle: 'dineshh2047',
  rating: null,
  highestRating: null,
  stars: null,
  globalRank: null,
  countryRank: null,
  totalSolved: null,
  contests: null,
  source: 'unavailable',
};

const DEFAULT_GFG: GFGData = {
  handle: 'dinesh2047',
  codingScore: null,
  totalSolved: null,
  currentStreak: null,
  maxStreak: null,
  instituteRank: null,
  schoolSolved: null,
  basicSolved: null,
  easySolved: null,
  mediumSolved: null,
  hardSolved: null,
  source: 'unavailable',
};

const DEFAULT_CODEFORCES: CodeforcesData = {
  handle: 'dinesh2047',
  rating: null,
  maxRating: null,
  rank: null,
  maxRank: null,
  contests: null,
  totalSolved: null,
  contribution: null,
  history: [],
  source: 'unavailable',
};

const DEFAULT_GITHUB: GitHubData = {
  publicRepos: PROFILE.stats.publicRepos,
  followers: PROFILE.stats.githubFollowers,
  following: PROFILE.stats.githubFollowing,
  source: 'snapshot',
};

const PROJECT_FILTERS = ['All', 'Flagship', 'Internship', 'Platform', 'Tooling'] as const;
const ACH_FILTERS = ['All', 'Competition', 'DSA / CP', 'Open Source'] as const;
const INITIAL_PROJECTS_COUNT = 8;
const INITIAL_CERTS_COUNT = 6;
const INITIAL_ACHIEVEMENTS_COUNT = 6;

function LayeredHeroStage({ children }: { children?: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 110, damping: 22, mass: 0.6 });

  // Scroll-linked parallax across the 3 hero planes
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const scrollBackY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const scrollLeftX = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const scrollRightX = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const scrollPortraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const scrollFrontY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  // Mouse-linked opposing parallax (desktop fine pointers)
  const backX = useTransform(sx, [-0.5, 0.5], [22, -22]);
  const backY = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const portraitX = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const portraitY = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const frontX = useTransform(sx, [-0.5, 0.5], [-28, 28]);
  const frontY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex w-full flex-col items-center justify-end select-none"
    >
      {/* Responsive spatial stage tuned for both 375px phones and 1920px desktops */}
      <div className="relative flex w-full h-[330px] sm:h-[450px] md:h-[520px] lg:h-[550px] items-end justify-center">
        {/* Multiplayer Figma-style collaborative cursor build animation */}
        <HeroMultiplayerCursors />

        {/* LAYER 1 (BEHIND portrait): DIN  [HEAD]  ESH — justify-between on mobile so ALL 6 letters stay visible! */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[15%] sm:top-[11%] md:top-[9%] left-0 right-0 z-10 flex items-center justify-between px-1 sm:justify-center sm:px-0 sm:gap-[clamp(3.8rem,10vw,10.5rem)]"
        >
          <motion.span
            style={{ x: scrollLeftX, y: backY }}
            initial={{ x: -64, opacity: 0 }}
            animate={{ x: 0, opacity: 0.95 }}
            transition={{ duration: 0.95, ease: [0.19, 1, 0.22, 1] }}
            className="whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.82] text-[clamp(3.1rem,13.5vw,16rem)] text-[var(--ink)] will-change-transform"
          >
            DIN
          </motion.span>
          <motion.span
            style={{ x: scrollRightX, y: backY }}
            initial={{ x: 64, opacity: 0 }}
            animate={{ x: 0, opacity: 0.95 }}
            transition={{ duration: 0.95, ease: [0.19, 1, 0.22, 1] }}
            className="whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.82] text-[clamp(3.1rem,13.5vw,16rem)] text-[var(--ink)] will-change-transform"
          >
            ESH
          </motion.span>
        </div>

        {/* Subtle crimson rim-light aura behind shoulders (zero box artifact) */}
        <motion.div
          style={{ x: portraitX, y: portraitY }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[14%] left-1/2 -translate-x-1/2 z-[15] h-[190px] w-[190px] sm:h-[320px] sm:w-[320px] md:h-[380px] md:w-[380px] rounded-full blur-[80px] opacity-25 dark:opacity-30"
        >
          <div className="h-full w-full rounded-full bg-[#FF3B24]" />
        </motion.div>

        {/* LAYER 2 (MIDDLE — FRAMELESS TRANSPARENT CUTOUT): Rises cleanly from baseline */}
        <motion.div
          style={{ x: portraitX, y: scrollPortraitY, scale: scrollPortraitScale }}
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          className="relative z-20 flex h-full items-end justify-center pb-[10px]"
        >
          <motion.div style={{ y: portraitY }} className="flex h-full items-end justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.avatar}
              alt="Dinesh Bhardwaj"
              className="h-[88%] sm:h-[90%] w-auto max-w-none object-contain object-bottom"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, transparent 96%)',
                maskImage: 'linear-gradient(to bottom, #000 72%, transparent 96%)',
              }}
            />
          </motion.div>
        </motion.div>

        {/* LAYER 3 (IN FRONT of lower chest): Clip-path curtain wipe + opposing scroll/mouse parallax */}
        <motion.h1
          style={{ x: frontX, y: scrollFrontY }}
          initial={{ opacity: 0, y: 42, clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.95, delay: 0.24, ease: [0.19, 1, 0.22, 1] }}
          className="pointer-events-none absolute bottom-[3%] sm:bottom-[5%] left-0 right-0 z-30 flex justify-center text-center leading-none"
        >
          <span className="sr-only">Dinesh </span>
          <motion.span
            style={{ y: frontY }}
            className="whitespace-nowrap font-display font-extrabold uppercase tracking-[-0.05em] leading-[0.84] text-[clamp(3.15rem,14.4vw,13.2rem)] text-[var(--accent)]"
          >
            BHARDWAJ
          </motion.span>
        </motion.h1>
      </div>

      {/* Tagline resting cleanly right below the layered stage */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 mt-5 sm:mt-6 text-center px-3"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function PortfolioApp() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [projectFilter, setProjectFilter] = useState<(typeof PROJECT_FILTERS)[number]>('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [showAllAchievements, setShowAllAchievements] = useState(false);
  const [achFilter, setAchFilter] = useState<(typeof ACH_FILTERS)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);
  const [activePlatform, setActivePlatform] = useState<CPPlatformKey>('leetcode');

  const [leetcode, setLeetcode] = useState<LeetCodeData>(DEFAULT_LEETCODE);
  const [codechef, setCodechef] = useState<CodeChefData>(DEFAULT_CODECHEF);
  const [gfg, setGfg] = useState<GFGData>(DEFAULT_GFG);
  const [codeforces, setCodeforces] = useState<CodeforcesData>(DEFAULT_CODEFORCES);
  const [github, setGithub] = useState<GitHubData>(DEFAULT_GITHUB);
  const [lcHistoryFallback, setLcHistoryFallback] = useState<RatingPoint[]>([]);
  const [statsLoading, setStatsLoading] = useState(true);

  const [copied, setCopied] = useState<string | null>(null);
  const [istTime, setIstTime] = useState('—:—');

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMsg, setSenderMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedAchievement) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAchievement(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedAchievement]);

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'light' || current === 'dark') setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('db-theme', next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    let active = true;

    fetch('/lc-history.json')
      .then((r) => (r.ok ? r.json() : []))
      .then((data: RatingPoint[]) => {
        if (active && Array.isArray(data) && data.length > 0) setLcHistoryFallback(data);
      })
      .catch(() => {});

    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.leetcode) setLeetcode((prev) => ({ ...prev, ...data.leetcode }));
        if (data.codechef) setCodechef((prev) => ({ ...prev, ...data.codechef }));
        if (data.gfg) setGfg((prev) => ({ ...prev, ...data.gfg }));
        if (data.codeforces) setCodeforces((prev) => ({ ...prev, ...data.codeforces }));
        if (data.github) setGithub((prev) => ({ ...prev, ...data.github }));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setStatsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${str} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 8%',
              toggleActions: 'play reset play reset',
            },
          }
        );
      });

      const line = document.querySelector('.exp-progress-line');
      const expWrap = document.querySelector('#experience-list');
      if (line && expWrap) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: expWrap,
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.5,
            },
          }
        );
      }
    }, rootRef);

    // Ensure ScrollTrigger recalculates cleanly once fonts/images finish laying out
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  const filteredProjects = useMemo(
    () =>
      projectFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === projectFilter),
    [projectFilter]
  );

  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_PROJECTS_COUNT);
  const hiddenProjectsCount = Math.max(0, filteredProjects.length - INITIAL_PROJECTS_COUNT);

  const visibleCertificates = showAllCerts
    ? CERTIFICATES
    : CERTIFICATES.slice(0, INITIAL_CERTS_COUNT);
  const hiddenCertsCount = Math.max(0, CERTIFICATES.length - INITIAL_CERTS_COUNT);

  const filteredAchievements = useMemo(
    () =>
      achFilter === 'All'
        ? ACHIEVEMENTS
        : ACHIEVEMENTS.filter((a) => a.category === achFilter),
    [achFilter]
  );

  const visibleAchievements = showAllAchievements
    ? filteredAchievements
    : filteredAchievements.slice(0, INITIAL_ACHIEVEMENTS_COUNT);
  const hiddenAchievementsCount = Math.max(0, filteredAchievements.length - INITIAL_ACHIEVEMENTS_COUNT);

  const copyValue = async (val: string, key: string) => {
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      // ignore clipboard errors
    }
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMsg.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setFormError(null);
    setFormSent(false);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'b7ba5db8-bc49-45f0-9f80-a8f3a660cac5',
          subject: 'Portfolio Contact Message',
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: senderMsg.trim(),
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setFormSent(true);
        setSenderName('');
        setSenderEmail('');
        setSenderMsg('');
        setTimeout(() => setFormSent(false), 5000);
      } else {
        setFormError(data.message || 'Could not send message. Please try again.');
      }
    } catch {
      setFormError('Network error while sending. Please email dinesh07bhardwaj@gmail.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -72 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  const lcHistory = leetcode.history.length > 5 ? leetcode.history : lcHistoryFallback;
  const activeMeta = CP_PLATFORMS.find((p) => p.key === activePlatform) ?? CP_PLATFORMS[0];

  const easyPct = Math.round((leetcode.easySolved / Math.max(leetcode.totalSolved, 1)) * 100);
  const medPct = Math.round((leetcode.mediumSolved / Math.max(leetcode.totalSolved, 1)) * 100);
  const hardPct = Math.round((leetcode.hardSolved / Math.max(leetcode.totalSolved, 1)) * 100);

  const gfgTotal = gfg.totalSolved ?? 0;
  const gfgBreakdown = [
    { label: 'Easy / Basic', count: (gfg.easySolved ?? 0) + (gfg.basicSolved ?? 0) + (gfg.schoolSolved ?? 0), color: '#2CC5A8' },
    { label: 'Medium', count: gfg.mediumSolved ?? 0, color: '#E8A838' },
    { label: 'Hard', count: gfg.hardSolved ?? 0, color: '#FF4D29' },
  ];

  const getCardPreviewStat = (key: CPPlatformKey) => {
    if (key === 'leetcode') return `${leetcode.rating} · ${leetcode.badge}`;
    if (key === 'codechef') {
      if (codechef.rating !== null) return `${codechef.rating}${codechef.stars ? ` · ${codechef.stars}` : ''}`;
      return statsLoading ? 'Syncing…' : 'View Profile';
    }
    if (key === 'gfg') {
      if (gfg.totalSolved !== null) return `${gfg.totalSolved} Solved`;
      return statsLoading ? 'Syncing…' : 'View Profile';
    }
    if (codeforces.rating !== null) return `${codeforces.rating} · ${codeforces.rank ?? 'Rated'}`;
    return statsLoading ? 'Syncing…' : 'View Profile';
  };

  return (
    <div id="top" ref={rootRef} className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <SmoothScroll />
      <CustomCursor />
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* ═══════════════════════ 01. HERO (Monumental Inline-Avatar Masthead) ═══════════════════════ */}
        <section className="relative min-h-[100svh] flex flex-col justify-between editorial-grid overflow-hidden pt-16 sm:pt-20 pb-8 sm:pb-10">
          {/* Quiet ambient warmth + architectural crosshair ticks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 h-[540px] w-[780px] rounded-full blur-[130px] opacity-[0.12]"
            style={{ background: 'radial-gradient(ellipse, var(--accent) 0%, transparent 68%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-extrabold text-[clamp(14rem,28vw,28rem)] leading-none tracking-[-0.07em] text-[var(--ink)] opacity-[0.024]"
          >
            47
          </div>

          {/* Center Frameless Layered Typography + Cutout Stage */}
          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 pt-2 sm:pt-4 pb-4">
            <LayeredHeroStage>
              <p className="mx-auto max-w-3xl font-display font-semibold tracking-[-0.025em] leading-[1.14] text-[clamp(1.15rem,2.3vw,1.95rem)] text-[var(--ink-secondary)]">
                Software Engineer building systems that{' '}
                <span className="text-[var(--ink)] underline decoration-[var(--accent)] decoration-[3px] underline-offset-[7px]">
                  scale under load.
                </span>
              </p>
            </LayeredHeroStage>
          </div>

          {/* Bottom Dock Bar: Clean centered CTAs (img2 stats removed!) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8"
          >
            <div className="border-t border-[var(--hairline-strong)] pt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
              <button
                onClick={() => scrollTo('projects')}
                data-cursor="WORK"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-3.5 font-code text-xs font-bold uppercase tracking-[0.15em] text-[#0B0B0A] transition-all hover:scale-[1.03] shadow-[0_12px_32px_-12px_rgba(255,77,41,0.55)] cursor-pointer"
              >
                Explore Selected Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <button
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-6 py-3 font-code text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  Contact
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  download="Dinesh_Bhardwaj_Resume.pdf"
                  data-cursor="RESUME"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-6 py-3 font-code text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ═══════════════════════ TICKER MARQUEE ═══════════════════════ */}
        <div className="marquee-wrapper relative border-y border-[var(--hairline)] bg-[var(--bg-elevated)]/65 py-4 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-10 whitespace-nowrap font-code text-xs uppercase tracking-[0.16em] text-[var(--ink-secondary)]"
              >
                <span>{item}</span>
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
              </span>
            ))}
          </div>
        </div>

        {/* ═══════════════════════ 02. ABOUT & STACK ═══════════════════════ */}
        <section id="about" className="relative py-24 sm:py-32 overflow-x-clip">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <SlideIn direction="left" className="lg:col-span-4">
                <EyebrowReveal className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  01 / Profile &amp; Ethos
                </EyebrowReveal>
                <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02] text-[var(--ink)]">
                  <SplitText text="Part systems architect," />{' '}
                  <span className="font-editorial italic font-normal text-[var(--accent)]">
                    <SplitText text="part algorithmist." delay={0.18} />
                  </span>
                </h2>
                <RevealRule accent className="mt-6 max-w-[120px]" />

                <CurtainReveal delay={0.15} className="mt-10 rounded-2xl">
                  <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-code text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        Education
                      </span>
                      <span className="font-code text-[10px] text-[var(--ink-muted)]">
                        {PROFILE.education.period}
                      </span>
                    </div>
                    <div className="mt-3 font-display text-xl font-bold text-[var(--ink)]">
                      {PROFILE.education.shortSchool}
                    </div>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                      {PROFILE.education.degree}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--hairline)] pt-3.5">
                      <span className="font-code text-[11px] text-[var(--ink-muted)]">
                        {PROFILE.education.location}
                      </span>
                      <span className="font-code text-sm font-bold text-[var(--ink)] tabular-nums">
                        CGPA <span className="text-[var(--accent)]">{PROFILE.education.cgpa}</span>
                      </span>
                    </div>
                  </div>
                </CurtainReveal>
              </SlideIn>

              <SlideIn direction="right" delay={0.1} className="lg:col-span-8">
                <ScrubOpacityText
                  text={`“${PROFILE.bio}”`}
                  className="font-editorial text-[clamp(1.65rem,2.7vw,2.35rem)] leading-[1.35] text-[var(--ink)] tracking-[-0.01em]"
                />

                <div className="mt-12 border-t border-[var(--hairline)]">
                  {SKILL_GROUPS.map((grp, idx) => (
                    <motion.div
                      key={grp.label}
                      initial={{ opacity: 0, x: -44 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.15 }}
                      transition={{ duration: 0.68, delay: idx * 0.055, ease: [0.19, 1, 0.22, 1] }}
                      className="group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 border-b border-[var(--hairline)] py-5 items-baseline transition-colors hover:bg-[var(--bg-elevated)]/45 px-2 -mx-2 rounded-lg"
                    >
                      <div className="sm:col-span-4 flex items-baseline gap-3">
                        <span className="font-editorial italic text-lg text-[var(--accent)]">
                          {grp.index}.
                        </span>
                        <span className="font-code text-xs uppercase tracking-[0.15em] text-[var(--ink)]">
                          {grp.label}
                        </span>
                      </div>
                      <div className="sm:col-span-8 flex flex-wrap gap-x-2 gap-y-2">
                        {grp.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[var(--hairline)] bg-[var(--bg-card)] px-3 py-1 font-code text-[11px] text-[var(--ink-secondary)] transition-colors group-hover:border-[var(--hairline-strong)] group-hover:text-[var(--ink)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </SlideIn>
            </div>
          </div>
        </section>

        {/* Continuous Scroll-Scrubbed Kinetic Display Band */}
        <ScrollScrubBand text="Experience & Open Source" direction="left" />

        {/* ═══════════════════════ 02. EXPERIENCE TIMELINE ═══════════════════════ */}
        <section id="experience" className="relative py-24 sm:py-32 border-t border-[var(--hairline)] bg-[var(--bg-elevated)]/30">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="gsap-reveal max-w-2xl mb-16">
              <div className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                02 / Career Trajectory
              </div>
              <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[var(--ink)]">
                <SplitText text="Where I've" />{' '}
                <span className="font-editorial italic font-normal text-[var(--accent)]">
                  <SplitText text="shipped impact." delay={0.14} />
                </span>
              </h2>
              <RevealRule accent className="mt-6 max-w-[140px]" />
            </div>

            <div id="experience-list" className="relative pl-7 sm:pl-12">
              <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[var(--hairline)]" />
              <div className="exp-progress-line origin-top absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--accent)]" />

              <div className="space-y-12">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -64 : 64, rotateX: 12 }}
                    whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
                    viewport={{ once: false, amount: 0.14 }}
                    style={{ transformPerspective: 1050 }}
                    transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
                    className="relative rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-9 transition-colors hover:border-[var(--hairline-strong)] will-change-transform"
                  >
                    <span
                      className={`absolute -left-[26px] sm:-left-[42px] top-9 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] ${
                        exp.current ? 'bg-[var(--accent)] shadow-[0_0_0_4px_var(--accent-soft)]' : 'bg-[var(--ink)]'
                      }`}
                    />

                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[var(--hairline)] pb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-code text-[11px] text-[var(--accent)]">
                            {exp.index}
                          </span>
                          <span className="font-code text-[10px] uppercase tracking-[0.14em] rounded-full border border-[var(--hairline-strong)] px-2.5 py-0.5 text-[var(--ink-secondary)]">
                            {exp.type}
                          </span>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 font-code text-[10px] uppercase tracking-[0.14em] text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Active
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                          {exp.role}
                        </h3>
                        <p className="mt-1 font-editorial italic text-xl text-[var(--ink-secondary)]">
                          {exp.company}
                        </p>
                      </div>

                      <div className="md:text-right shrink-0 font-code text-xs text-[var(--ink-muted)] space-y-1">
                        <div className="text-[var(--ink)] font-semibold">{exp.period}</div>
                        <div>{exp.location}</div>
                      </div>
                    </div>

                    <p className="mt-5 font-display text-base sm:text-lg font-medium text-[var(--ink)]">
                      {exp.headline}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[var(--bg-elevated)] border border-[var(--hairline)] px-3 py-1 font-code text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Continuous Scroll-Scrubbed Kinetic Display Band */}
        <ScrollScrubBand text="Selected Engineering Work" direction="right" />

        {/* ═══════════════════════ 03. SELECTED PROJECTS (8 + Show More) ═══════════════════════ */}
        <section id="projects" className="relative py-24 sm:py-32 border-t border-[var(--hairline)]">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <EyebrowReveal className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  03 / Selected Engineering Work
                </EyebrowReveal>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[var(--ink)]">
                  <SplitText text="Shipped" />{' '}
                  <span className="font-editorial italic font-normal text-[var(--accent)]">
                    <SplitText text="builds" delay={0.12} />
                  </span>
                  <span className="text-outline ml-3 hidden sm:inline">({PROJECTS.length})</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-card)] p-1.5">
                {PROJECT_FILTERS.map((f) => {
                  const active = projectFilter === f;
                  return (
                    <button
                      key={f}
                      onClick={() => {
                        setProjectFilter(f);
                        setShowAllProjects(false);
                      }}
                      className={`relative px-4 py-1.5 rounded-full font-code text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active ? 'text-[#0B0B0A] font-semibold' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="proj-filter"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[var(--accent)] -z-0"
                        />
                      )}
                      <span className="relative z-10">{f}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {visibleProjects.map((project, idx) => {
                const colSpan =
                  projectFilter === 'All'
                    ? idx % 4 === 0
                      ? 'md:col-span-7'
                      : idx % 4 === 1
                        ? 'md:col-span-5'
                        : idx % 4 === 2
                          ? 'md:col-span-5'
                          : 'md:col-span-7'
                    : 'md:col-span-6';

                return (
                  <Tilt3DCard
                    key={project.id}
                    delay={(idx % 2) * 0.08}
                    onClick={() => setSelectedProject(project)}
                    cursorLabel="CASE STUDY"
                    className={`group flex flex-col overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] transition-colors duration-500 hover:border-[var(--accent)]/60 cursor-pointer ${colSpan}`}
                  >
                    <div className="relative h-56 sm:h-60 overflow-hidden border-b border-[var(--hairline)]">
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                        <ProjectVisual project={project} />
                      </div>
                      <span className="absolute top-4 right-4 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 font-code text-[10px] uppercase tracking-[0.14em] text-[#F3EFE6]">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-code text-[11px] text-[var(--accent)]">
                              {project.index}
                            </span>
                            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                              {project.title}
                            </h3>
                          </div>
                          <p className="mt-1 font-editorial italic text-lg text-[var(--ink-secondary)]">
                            {project.subtitle}
                          </p>
                        </div>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-[var(--ink)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#0B0B0A]">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                        {project.summary}
                      </p>

                      <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)]/70">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 font-code text-[10px] text-[var(--ink-secondary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 font-code text-[11px] text-[var(--ink-muted)]">
                          {typeof project.stars === 'number' && project.stars > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3 text-[var(--accent)]" /> {project.stars}
                            </span>
                          )}
                          {typeof project.forks === 'number' && project.forks > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3 w-3" /> {project.forks}
                            </span>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} live link`}
                              className="hover:text-[var(--accent)] transition-colors"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.title} GitHub repository`}
                              className="hover:text-[var(--accent)] transition-colors"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>

            {hiddenProjectsCount > 0 && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => setShowAllProjects((v) => !v)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-8 py-3.5 font-code text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0B0A] cursor-pointer"
                >
                  {showAllProjects ? (
                    <>
                      Show Less Projects <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Show More Projects (+{hiddenProjectsCount}) <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Continuous Scroll-Scrubbed Kinetic Display Band */}
        <ScrollScrubBand text="Competitive Programming Arena" direction="right" />

        {/* ═══════════════════════ 05. CP STATS ARENA (Interactive Multi-Platform Switcher) ═══════════════════════ */}
        <section id="cp" className="relative py-24 sm:py-32 border-t border-[var(--hairline)]">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <div className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)] flex items-center gap-2">
                  <span>04 / Competitive Programming Arena</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--hairline-strong)] px-2 py-0.5 text-[9px] text-[var(--ink-secondary)]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        activePlatform === 'leetcode'
                          ? leetcode.source === 'live'
                            ? 'bg-emerald-400 animate-pulse'
                            : 'bg-[var(--accent)]'
                          : activePlatform === 'codechef'
                            ? codechef.source === 'live'
                              ? 'bg-emerald-400 animate-pulse'
                              : 'bg-amber-400'
                            : activePlatform === 'gfg'
                              ? gfg.source === 'live'
                                ? 'bg-emerald-400 animate-pulse'
                                : 'bg-amber-400'
                              : codeforces.source === 'live'
                                ? 'bg-emerald-400 animate-pulse'
                                : 'bg-amber-400'
                      }`}
                    />
                    {activePlatform === 'leetcode'
                      ? leetcode.source === 'live'
                        ? 'LIVE SYNC'
                        : 'VERIFIED SNAPSHOT'
                      : (activePlatform === 'codechef' && codechef.source === 'live') ||
                          (activePlatform === 'gfg' && gfg.source === 'live') ||
                          (activePlatform === 'codeforces' && codeforces.source === 'live')
                        ? 'LIVE SYNC'
                        : 'DIRECT PROFILE'}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[var(--ink)]">
                  <SplitText text="Sharp under" />{' '}
                  <span className="font-editorial italic font-normal text-[var(--accent)]">
                    <SplitText text="contest clocks." delay={0.14} />
                  </span>
                </h2>
              </div>
              <a
                href={activeMeta.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.14em] text-[var(--ink)] editorial-link"
              >
                {activeMeta.name} · @{activeMeta.handle}{' '}
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: activeMeta.accent }} />
              </a>
            </div>

            {/* Dynamic Active Platform Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlatform}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* ── LEETCODE PANEL ── */}
                {activePlatform === 'leetcode' && (
                  <>
                    <div className="lg:col-span-8 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col justify-between">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-b border-[var(--hairline)] pb-6 mb-6">
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Current Rating
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[var(--accent)]">
                            <RollCounter value={leetcode.rating} />
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5">
                            {leetcode.badge} Badge
                          </div>
                        </div>
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Peak Rating
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[var(--ink)]">
                            <RollCounter value={leetcode.peak} />
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5">
                            Top {leetcode.topPercentage}
                          </div>
                        </div>
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Contests
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[var(--ink)]">
                            <RollCounter value={leetcode.attendedContestsCount} />
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5">
                            Rated Rounds
                          </div>
                        </div>
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Global Rank
                          </div>
                          <div className="mt-1 font-display text-2xl sm:text-3xl font-bold tabular-nums text-[var(--ink)]">
                            #{leetcode.globalRanking}
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5">
                            Profile #{leetcode.profileRanking}
                          </div>
                        </div>
                      </div>
                      <RatingChart points={lcHistory} peak={leetcode.peak} accentColor="#FF4D29" threshold={2000} label="LeetCode rating curve" />
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-6">
                      <div className="rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-code text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                              Solved Archive
                            </span>
                            <Trophy className="h-4 w-4 text-[var(--accent)]" />
                          </div>
                          <div className="mt-3 font-display text-5xl font-bold tabular-nums text-[var(--ink)]">
                            <RollCounter value={leetcode.totalSolved} />
                          </div>
                          <div className="font-editorial italic text-lg text-[var(--ink-secondary)]">
                            verified LeetCode submissions
                          </div>
                        </div>

                        <div className="mt-7 space-y-4">
                          {[
                            { label: 'Easy', count: leetcode.easySolved, pct: easyPct, color: '#2CC5A8' },
                            { label: 'Medium', count: leetcode.mediumSolved, pct: medPct, color: '#E8A838' },
                            { label: 'Hard', count: leetcode.hardSolved, pct: hardPct, color: '#FF4D29' },
                          ].map((row) => (
                            <div key={row.label}>
                              <div className="flex justify-between font-code text-[11px] mb-1.5">
                                <span className="text-[var(--ink-secondary)] uppercase tracking-[0.12em]">
                                  {row.label}
                                </span>
                                <span className="tabular-nums text-[var(--ink)] font-semibold">
                                  {row.count} <span className="text-[var(--ink-muted)]">({row.pct}%)</span>
                                </span>
                              </div>
                              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${row.pct}%` }}
                                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: row.color }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--accent)]/60 flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2 font-code text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                            <Github className="h-3.5 w-3.5 text-[var(--accent)]" /> GitHub @{PROFILE.handle}
                          </div>
                          <div className="mt-2 flex items-baseline gap-4 font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
                            <span>
                              {github.publicRepos}{' '}
                              <span className="font-code text-[10px] font-normal uppercase text-[var(--ink-muted)]">
                                Repos
                              </span>
                            </span>
                            <span>
                              {github.followers}{' '}
                              <span className="font-code text-[10px] font-normal uppercase text-[var(--ink-muted)]">
                                Followers
                              </span>
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-[var(--ink-muted)] transition-all group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </>
                )}

                {/* ── CODECHEF PANEL ── */}
                {activePlatform === 'codechef' && (
                  <>
                    <div className="lg:col-span-8 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-6 mb-6">
                          <div>
                            <div className="font-code text-[10px] uppercase tracking-[0.16em]" style={{ color: '#C48A5A' }}>
                              CodeChef · @{codechef.handle}
                            </div>
                            <div className="mt-2 font-display text-4xl sm:text-5xl font-bold tabular-nums text-[var(--ink)]">
                              {codechef.rating !== null ? codechef.rating : 'Live Profile'}
                              {codechef.stars && (
                                <span className="ml-3 font-code text-lg font-semibold align-middle rounded-full px-3 py-1 border border-[#C48A5A]/40 text-[#C48A5A]">
                                  {codechef.stars}
                                </span>
                              )}
                            </div>
                          </div>
                          <a
                            href={PROFILE.codechef}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#C48A5A] px-5 py-2.5 font-code text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B0B0A] hover:scale-[1.03] transition-transform"
                          >
                            Open CodeChef <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                          {[
                            ['Highest Rating', codechef.highestRating !== null ? String(codechef.highestRating) : '—'],
                            ['Global Rank', codechef.globalRank ? `#${codechef.globalRank}` : '—'],
                            ['Country Rank', codechef.countryRank ? `#${codechef.countryRank}` : '—'],
                            ['Contests', codechef.contests !== null ? String(codechef.contests) : '—'],
                          ].map(([lbl, val]) => (
                            <div key={lbl} className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)]/45 p-4">
                              <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                {lbl}
                              </div>
                              <div className="mt-2 font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
                                {val}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="mt-6 font-code text-[11px] text-[var(--ink-muted)]">
                        {codechef.source === 'live'
                          ? 'Synced live from codechef.com/users/dineshh2047 (cached hourly).'
                          : 'CodeChef blocks automated headless fetches intermittently — open the live profile directly to inspect real-time ratings and Starters history.'}
                      </p>
                    </div>

                    <div className="lg:col-span-4 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-code text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                            Total Solved
                          </span>
                          <Award className="h-4 w-4 text-[#C48A5A]" />
                        </div>
                        <div className="mt-3 font-display text-5xl font-bold tabular-nums text-[var(--ink)]">
                          {codechef.totalSolved !== null ? codechef.totalSolved : '—'}
                        </div>
                        <div className="font-editorial italic text-lg text-[var(--ink-secondary)]">
                          problems submitted on @{codechef.handle}
                        </div>
                      </div>
                      <div className="mt-6 border-t border-[var(--hairline)] pt-5 font-code text-[11px] text-[var(--ink-secondary)]">
                        Competing across CodeChef Starters with clean C++ contest templates.
                      </div>
                    </div>
                  </>
                )}

                {/* ── GEEKSFORGEEKS PANEL ── */}
                {activePlatform === 'gfg' && (
                  <>
                    <div className="lg:col-span-8 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-6 mb-6">
                          <div>
                            <div className="font-code text-[10px] uppercase tracking-[0.16em]" style={{ color: '#2F8D46' }}>
                              GeeksforGeeks · @{gfg.handle}
                            </div>
                            <div className="mt-2 font-display text-4xl sm:text-5xl font-bold tabular-nums text-[var(--ink)]">
                              {gfg.codingScore !== null ? gfg.codingScore : 'Campus Mantri'}
                              {gfg.codingScore !== null && (
                                <span className="ml-2 font-code text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                  Coding Score
                                </span>
                              )}
                            </div>
                          </div>
                          <a
                            href={PROFILE.gfg}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#2F8D46] px-5 py-2.5 font-code text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:scale-[1.03] transition-transform"
                          >
                            Open GfG <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                          {[
                            ['Total Solved', gfg.totalSolved !== null ? String(gfg.totalSolved) : '—'],
                            ['Current Streak', gfg.currentStreak !== null ? `${gfg.currentStreak}d` : '—'],
                            ['Longest Streak', gfg.maxStreak !== null ? `${gfg.maxStreak}d` : '—'],
                            ['Institute Rank', gfg.instituteRank ? `#${gfg.instituteRank}` : '—'],
                          ].map(([lbl, val]) => (
                            <div key={lbl} className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)]/45 p-4">
                              <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                {lbl}
                              </div>
                              <div className="mt-2 font-display text-2xl font-bold tabular-nums text-[var(--ink)]">
                                {val}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center gap-2 font-code text-[11px] text-[var(--ink-muted)]">
                        <Flame className="h-3.5 w-3.5 text-[#2F8D46]" />
                        <span>
                          {gfg.source === 'live'
                            ? 'Synced live from GeeksforGeeks profile API (cached hourly).'
                            : 'Official GeeksforGeeks Campus Ambassador at SBBSU Jalandhar & winner of GeeksforGeeks × NPCI DSA Challenge.'}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-4 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between">
                      <div>
                        <span className="font-code text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                          Difficulty Breakdown
                        </span>
                        <div className="mt-3 font-display text-4xl font-bold tabular-nums text-[var(--ink)]">
                          {gfg.totalSolved !== null ? gfg.totalSolved : 'POTD'}
                        </div>
                        <div className="font-editorial italic text-lg text-[var(--ink-secondary)]">
                          consistent daily problem solving
                        </div>
                      </div>

                      <div className="mt-6 space-y-3.5">
                        {gfgBreakdown.map((row) => {
                          const pct = gfgTotal > 0 ? Math.round((row.count / gfgTotal) * 100) : 0;
                          return (
                            <div key={row.label}>
                              <div className="flex justify-between font-code text-[11px] mb-1.5">
                                <span className="text-[var(--ink-secondary)] uppercase tracking-[0.12em]">
                                  {row.label}
                                </span>
                                <span className="tabular-nums text-[var(--ink)] font-semibold">
                                  {gfgTotal > 0 ? `${row.count} (${pct}%)` : '—'}
                                </span>
                              </div>
                              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: row.color }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* ── CODEFORCES PANEL ── */}
                {activePlatform === 'codeforces' && (
                  <>
                    <div className="lg:col-span-8 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col justify-between">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-b border-[var(--hairline)] pb-6 mb-6">
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Current Rating
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#3B82F6]">
                            {codeforces.rating !== null ? codeforces.rating : '—'}
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5 capitalize">
                            {codeforces.rank ?? 'Codeforces'}
                          </div>
                        </div>
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Max Rating
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[var(--ink)]">
                            {codeforces.maxRating !== null ? codeforces.maxRating : '—'}
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5 capitalize">
                            {codeforces.maxRank ?? 'Peak Tier'}
                          </div>
                        </div>
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Contests
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[var(--ink)]">
                            {codeforces.contests !== null ? codeforces.contests : '—'}
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5">
                            Rated Rounds
                          </div>
                        </div>
                        <div>
                          <div className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            Problems Solved
                          </div>
                          <div className="mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums text-[var(--ink)]">
                            {codeforces.totalSolved !== null ? codeforces.totalSolved : '—'}
                          </div>
                          <div className="font-code text-[10px] text-[var(--ink-secondary)] mt-0.5">
                            Unique AC
                          </div>
                        </div>
                      </div>

                      {codeforces.history.length >= 2 ? (
                        <RatingChart
                          points={codeforces.history}
                          peak={codeforces.maxRating ?? 0}
                          accentColor="#3B82F6"
                          threshold={1200}
                          label="Codeforces rating curve"
                        />
                      ) : (
                        <div className="flex h-44 flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)]/30 p-6 text-center">
                          <span className="font-code text-xs text-[var(--ink-muted)]">
                            {codeforces.source === 'live'
                              ? 'Connected live to Codeforces API for @dinesh2047.'
                              : 'Open @dinesh2047 on Codeforces to view live contest rounds and submissions.'}
                          </span>
                          <a
                            href={PROFILE.codeforces}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6] px-4 py-2 font-code text-[11px] font-bold uppercase tracking-[0.14em] text-white"
                          >
                            Open Codeforces <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-4 rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col justify-between">
                      <div>
                        <span className="font-code text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                          Codeforces Profile
                        </span>
                        <div className="mt-3 font-display text-4xl font-bold text-[var(--ink)]">
                          @{codeforces.handle}
                        </div>
                        <div className="mt-1 font-editorial italic text-lg text-[var(--ink-secondary)] capitalize">
                          {codeforces.rank ?? 'Competitive Programmer'}
                        </div>
                      </div>
                      <div className="space-y-3 border-t border-[var(--hairline)] pt-5 font-code text-xs">
                        <div className="flex justify-between">
                          <span className="text-[var(--ink-muted)]">Contribution</span>
                          <span className="text-[var(--ink)] font-semibold">
                            {codeforces.contribution !== null ? codeforces.contribution : '—'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[var(--ink-muted)]">API Status</span>
                          <span className="text-[#3B82F6] uppercase">{codeforces.source}</span>
                        </div>
                        <a
                          href={PROFILE.codeforces}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--hairline-strong)] py-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--ink)] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors"
                        >
                          View Profile <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Interactive Platform Switcher Cards (Replaces the 3 POTD repo cards) */}
            <div className="gsap-reveal mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CP_PLATFORMS.map((platform) => {
                const isSelected = activePlatform === platform.key;
                return (
                  <button
                    key={platform.key}
                    type="button"
                    onClick={() => setActivePlatform(platform.key)}
                    data-cursor="SWITCH"
                    className={`group text-left rounded-2xl border p-5 transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[var(--bg-card)] shadow-[var(--shadow-lg)] -translate-y-0.5'
                        : 'bg-[var(--bg-card)]/75 border-[var(--hairline)] hover:border-[var(--hairline-strong)] hover:-translate-y-0.5'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: platform.accent, boxShadow: `0 12px 30px -18px ${platform.accent}` }
                        : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-code text-[10px] font-semibold uppercase tracking-[0.12em]"
                        style={{
                          backgroundColor: `${platform.accent}22`,
                          color: platform.accent,
                        }}
                      >
                        @{platform.handle}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-opacity ${
                          isSelected ? 'opacity-100' : 'opacity-25 group-hover:opacity-60'
                        }`}
                        style={{ backgroundColor: platform.accent }}
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="font-display text-lg font-bold text-[var(--ink)] flex items-center justify-between">
                        {platform.name}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: isSelected ? platform.accent : 'var(--ink-muted)' }}
                        />
                      </h3>
                      <div className="mt-1 font-code text-xs font-semibold tabular-nums" style={{ color: platform.accent }}>
                        {getCardPreviewStat(platform.key)}
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                        {platform.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ 06. ACHIEVEMENTS LEDGER ═══════════════════════ */}
        <section id="achievements" className="relative py-24 sm:py-32 border-t border-[var(--hairline)] bg-[var(--bg-elevated)]/25">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <EyebrowReveal className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  05 / Honors &amp; Recognition
                </EyebrowReveal>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[var(--ink)]">
                  <SplitText text="Index of" />{' '}
                  <span className="font-editorial italic font-normal text-[var(--accent)]">
                    <SplitText text="wins & ranks." delay={0.12} />
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--bg-card)] p-1.5">
                {ACH_FILTERS.map((f) => {
                  const active = achFilter === f;
                  return (
                    <button
                      key={f}
                      onClick={() => {
                        setAchFilter(f);
                        setShowAllAchievements(false);
                      }}
                      className={`relative px-4 py-1.5 rounded-full font-code text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active ? 'text-[#0B0B0A] font-semibold' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="ach-filter"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[var(--accent)] -z-0"
                        />
                      )}
                      <span className="relative z-10">{f}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[var(--hairline-strong)]">
              {visibleAchievements.map((ach, idx) => (
                <motion.div
                  key={ach.index}
                  initial={{ opacity: 0, x: -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.66, delay: idx * 0.04, ease: [0.19, 1, 0.22, 1] }}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-[var(--hairline)] py-6 px-3 -mx-3 rounded-xl transition-colors hover:bg-[var(--bg-card)]"
                >
                  <div className="md:col-span-2 flex items-center gap-4">
                    <span className="font-code text-[11px] text-[var(--ink-muted)]">{ach.index}</span>
                    <span
                      className={`font-editorial italic text-3xl sm:text-4xl leading-none tabular-nums ${
                        ach.highlight ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {ach.rank}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-2">
                      <span>{ach.title}</span>
                      {ach.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedAchievement(ach)}
                          aria-label={`View photo for ${ach.title}`}
                          data-cursor="PHOTO"
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] text-[var(--accent)] transition-all hover:scale-110 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0B0A] cursor-pointer"
                        >
                          <ImageIcon className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{ach.detail}</p>
                  </div>
                  <div className="md:col-span-3 font-code text-xs text-[var(--ink-secondary)]">
                    {ach.org}
                  </div>
                  <div className="md:col-span-2 flex md:justify-end items-center gap-2">
                    <span className="rounded-full border border-[var(--hairline-strong)] px-2.5 py-1 font-code text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                      {ach.category}
                    </span>
                    <span className="font-code text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {ach.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {hiddenAchievementsCount > 0 && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => setShowAllAchievements((v) => !v)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-8 py-3.5 font-code text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0B0A] cursor-pointer"
                >
                  {showAllAchievements ? (
                    <>
                      Show Less Honors <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Show More Honors (+{hiddenAchievementsCount}) <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════════ 07. CERTIFICATES (6 + Show More) ═══════════════════════ */}
        <section id="certificates" className="relative py-24 sm:py-32 border-t border-[var(--hairline)]">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div>
                <EyebrowReveal className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  06 / Verified Credentials
                </EyebrowReveal>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.98] text-[var(--ink)]">
                  <SplitText text="Certificates" />{' '}
                  <span className="font-editorial italic font-normal text-[var(--accent)]">
                    <SplitText text="& seals." delay={0.12} />
                  </span>
                  <span className="text-outline ml-3 hidden sm:inline">({CERTIFICATES.length})</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
                Verified competition finishes, national coding challenge wins, and top-10 open-source certificates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCertificates.map((cert, idx) => (
                <FlipCard3D
                  key={cert.id}
                  delay={(idx % 3) * 0.08}
                  onClick={() => setSelectedCert(cert)}
                  cursorLabel="PREVIEW"
                  className="group text-left relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--bg-card)] transition-colors duration-300 hover:border-[var(--accent)]/60 cursor-pointer"
                >
                  {/* Certificate Image Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)]">
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <CertificateCardVisual cert={cert} />
                    </div>
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 font-code text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B0B0A] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <Eye className="h-3.5 w-3.5" /> View Certificate
                      </span>
                    </div>
                  </div>

                  {/* Metadata Footer */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-code text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: cert.accent }}>
                          <Award className="h-3 w-3" />
                          {cert.issuer}
                        </span>
                        <span className="font-code text-[11px] tabular-nums text-[var(--ink-muted)]">
                          {cert.year}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--hairline)] pt-3.5">
                      <span className="rounded-full border border-[var(--hairline-strong)] px-2.5 py-0.5 font-code text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                        {cert.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors">
                        Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </FlipCard3D>
              ))}
            </div>

            {hiddenCertsCount > 0 && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => setShowAllCerts((v) => !v)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-8 py-3.5 font-code text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0B0A] cursor-pointer"
                >
                  {showAllCerts ? (
                    <>
                      Show Less Certificates <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Show More Certificates (+{hiddenCertsCount}) <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════════ 08. CONTACT ═══════════════════════ */}
        <section id="contact" className="relative py-24 sm:py-32 border-t border-[var(--hairline)] editorial-grid overflow-x-clip">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
              <SlideIn direction="left" className="lg:col-span-6">
                <EyebrowReveal className="font-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  07 / Contact &amp; Availability
                </EyebrowReveal>
                <h2 className="mt-5 font-display text-[clamp(2.8rem,5.8vw,5.2rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
                  <SplitText text="Have a sharp problem?" />
                  <span className="block font-editorial italic font-normal text-[var(--accent)] mt-2">
                    <SplitText text="Let's build it." delay={0.18} />
                  </span>
                </h2>
                <RevealRule accent className="mt-6 max-w-[140px]" />
                <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-secondary)]">
                  Open to SWE / Full-Stack Internships, New Grad 2027 engineering roles, ambitious hackathons, and open-source collaborations.
                </p>

                <div className="mt-9 space-y-3 max-w-md">
                  <button
                    onClick={() => copyValue(PROFILE.email, 'email')}
                    className="w-full flex items-center justify-between rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-5 py-4 transition-colors hover:border-[var(--accent)] cursor-pointer group"
                  >
                    <span className="flex items-center gap-3 text-left">
                      <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                      <span className="font-code text-xs sm:text-sm text-[var(--ink)] break-all">
                        {PROFILE.email}
                      </span>
                    </span>
                    <span className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0 ml-2 flex items-center gap-1">
                      {copied === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Copy
                        </>
                      )}
                    </span>
                  </button>

                  <button
                    onClick={() => copyValue(PROFILE.phone, 'phone')}
                    className="w-full flex items-center justify-between rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-5 py-4 transition-colors hover:border-[var(--accent)] cursor-pointer group"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[var(--accent)] shrink-0" />
                      <span className="font-code text-xs sm:text-sm text-[var(--ink)] tabular-nums">
                        {PROFILE.phone}
                      </span>
                    </span>
                    <span className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] group-hover:text-[var(--accent)] flex items-center gap-1">
                      {copied === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Copy
                        </>
                      )}
                    </span>
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { label: 'GitHub', href: PROFILE.github, icon: Github },
                    { label: 'LinkedIn', href: PROFILE.linkedin, icon: Linkedin },
                    { label: 'LeetCode', href: PROFILE.leetcode, icon: Terminal },
                    { label: 'dineshh.tech', href: PROFILE.website, icon: Globe },
                  ].map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-card)] px-4 py-2 font-code text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Icon className="h-3.5 w-3.5" /> {label}
                    </a>
                  ))}
                </div>
              </SlideIn>

              <SlideIn direction="right" delay={0.1} className="lg:col-span-6">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-3xl border border-[var(--hairline-strong)] bg-[var(--bg-card)] p-6 sm:p-9 shadow-[var(--shadow-lg)] space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4">
                    <span className="font-code text-xs uppercase tracking-[0.16em] text-[var(--ink)]">
                      Send a Direct Note
                    </span>
                    <span className="font-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      Replies &lt; 24h
                    </span>
                  </div>

                  <div>
                    <label htmlFor="name" className="block font-code text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted)] mb-2">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Aarav Mehta / Recruiter"
                      className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-code text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted)] mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-code text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted)] mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={senderMsg}
                      onChange={(e) => setSenderMsg(e.target.value)}
                      placeholder="Tell me about the role, project, or idea you'd like to build together…"
                      className="w-full resize-none rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 font-code text-xs text-rose-300"
                    >
                      {formError}
                    </p>
                  )}

                  {formSent && (
                    <p
                      role="status"
                      className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 font-code text-xs text-emerald-300"
                    >
                      Message sent! I&apos;ll get back to you within 24 hours.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-code text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0A] transition-transform hover:scale-[1.015] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending Message…
                      </>
                    ) : formSent ? (
                      <>
                        <Check className="h-4 w-4" /> Message Sent!
                      </>
                    ) : (
                      <>
                        Launch Message <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              </SlideIn>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════ FOOTER ═══════════════════════ */}
      <footer className="border-t border-[var(--hairline)] bg-[var(--bg)] py-10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-code text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <div>
            © {new Date().getFullYear()} <span className="text-[var(--ink)]">Dinesh Bhardwaj</span> · contact@dineshh.tech
          </div>
          <div className="flex items-center gap-5">
            <span className="tabular-nums text-[var(--ink-secondary)]">{istTime}</span>
            <button
              onClick={() => scrollTo('top')}
              className="text-[var(--accent)] hover:underline cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />

      {/* Honor / Achievement Photo Lightbox (only opens for rows with imageUrl) */}
      <AnimatePresence>
        {selectedAchievement && selectedAchievement.imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedAchievement(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedAchievement.title}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[var(--hairline-strong)] bg-[var(--bg)] shadow-[var(--shadow-lg)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                    {selectedAchievement.title}
                  </h3>
                  <p className="font-code text-[11px] text-[var(--ink-muted)]">
                    {selectedAchievement.org} · {selectedAchievement.year}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedAchievement(null)}
                  aria-label="Close photo preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[75vh] overflow-hidden bg-black flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedAchievement.imageUrl}
                  alt={selectedAchievement.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
