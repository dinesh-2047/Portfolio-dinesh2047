import { NextResponse } from 'next/server';
import { PROFILE } from '@/data/portfolioData';

export const dynamic = 'force-dynamic';

export interface ContestPoint {
  t: number;
  r: number;
  rank: number;
  name: string;
}

export async function GET() {
  let leetcode = {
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
    history: [] as ContestPoint[],
    source: 'snapshot' as 'live' | 'snapshot',
  };

  let codechef = {
    handle: 'dineshh2047',
    rating: null as number | null,
    highestRating: null as number | null,
    stars: null as string | null,
    globalRank: null as string | null,
    countryRank: null as string | null,
    totalSolved: null as number | null,
    contests: null as number | null,
    source: 'unavailable' as 'live' | 'unavailable',
  };

  let gfg = {
    handle: 'dinesh2047',
    codingScore: null as number | null,
    totalSolved: null as number | null,
    currentStreak: null as number | null,
    maxStreak: null as number | null,
    instituteRank: null as string | null,
    schoolSolved: null as number | null,
    basicSolved: null as number | null,
    easySolved: null as number | null,
    mediumSolved: null as number | null,
    hardSolved: null as number | null,
    source: 'unavailable' as 'live' | 'unavailable',
  };

  let codeforces = {
    handle: 'dinesh2047',
    rating: null as number | null,
    maxRating: null as number | null,
    rank: null as string | null,
    maxRank: null as string | null,
    contests: null as number | null,
    totalSolved: null as number | null,
    contribution: null as number | null,
    history: [] as ContestPoint[],
    source: 'unavailable' as 'live' | 'unavailable',
  };

  let github = {
    publicRepos: PROFILE.stats.publicRepos,
    followers: PROFILE.stats.githubFollowers,
    following: PROFILE.stats.githubFollowing,
    source: 'snapshot' as 'live' | 'snapshot',
  };

  const fetchLeetCode = async () => {
    try {
      const query = `
        query stats($username: String!) {
          matchedUser(username: $username) {
            profile { ranking }
            submitStatsGlobal { acSubmissionNum { difficulty count } }
          }
          userContestRanking(username: $username) {
            attendedContestsCount
            rating
            globalRanking
            topPercentage
            badge { name }
          }
          userContestRankingHistory(username: $username) {
            attended
            rating
            ranking
            contest { title startTime }
          }
        }
      `;
      const res = await fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0' },
        body: JSON.stringify({ query, variables: { username: 'dinesh2047' } }),
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      });
      if (!res.ok) return;
      const json = await res.json();
      const user = json?.data?.matchedUser;
      const rank = json?.data?.userContestRanking;
      const hist = json?.data?.userContestRankingHistory;
      if (!user || !rank) return;

      const ac: { difficulty: string; count: number }[] = user.submitStatsGlobal?.acSubmissionNum || [];
      const getCount = (diff: string) => ac.find((x) => x.difficulty === diff)?.count;
      const attendedHistory: ContestPoint[] = Array.isArray(hist)
        ? hist
            .filter((h: { attended?: boolean }) => h.attended)
            .map((h: { contest: { startTime: number; title: string }; rating: number; ranking: number }) => ({
              t: h.contest.startTime,
              r: Math.round(h.rating),
              rank: h.ranking,
              name: h.contest.title,
            }))
        : [];
      const peak = attendedHistory.reduce((m, p) => (p.r > m ? p.r : m), Math.round(rank.rating));

      leetcode = {
        handle: 'dinesh2047',
        rating: Math.round(rank.rating),
        peak,
        badge: rank.badge?.name || 'Knight',
        topPercentage: `${Number(rank.topPercentage).toFixed(2)}%`,
        globalRanking: Number(rank.globalRanking).toLocaleString('en-US'),
        profileRanking: Number(user.profile?.ranking || 17690).toLocaleString('en-US'),
        attendedContestsCount: rank.attendedContestsCount,
        totalSolved: getCount('All') ?? leetcode.totalSolved,
        easySolved: getCount('Easy') ?? leetcode.easySolved,
        mediumSolved: getCount('Medium') ?? leetcode.mediumSolved,
        hardSolved: getCount('Hard') ?? leetcode.hardSolved,
        history: attendedHistory,
        source: 'live',
      };
    } catch {
      // Fallback to verified snapshot
    }
  };

  const fetchCodeforces = async () => {
    try {
      const [infoRes, ratingRes, statusRes] = await Promise.all([
        fetch('https://codeforces.com/api/user.info?handles=dinesh2047', {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(6500),
        }),
        fetch('https://codeforces.com/api/user.rating?handle=dinesh2047', {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(6500),
        }),
        fetch('https://codeforces.com/api/user.status?handle=dinesh2047&from=1&count=1500', {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(6500),
        }),
      ]);

      if (!infoRes.ok) return;
      const infoJson = await infoRes.json();
      if (infoJson.status !== 'OK' || !infoJson.result?.[0]) return;
      const u = infoJson.result[0];

      let history: ContestPoint[] = [];
      if (ratingRes.ok) {
        const rJson = await ratingRes.json();
        if (rJson.status === 'OK' && Array.isArray(rJson.result)) {
          history = rJson.result.map((c: { ratingUpdateTimeSeconds: number; newRating: number; rank: number; contestName: string }) => ({
            t: c.ratingUpdateTimeSeconds,
            r: c.newRating,
            rank: c.rank,
            name: c.contestName,
          }));
        }
      }

      let totalSolved: number | null = null;
      if (statusRes.ok) {
        const sJson = await statusRes.json();
        if (sJson.status === 'OK' && Array.isArray(sJson.result)) {
          const solved = new Set<string>();
          for (const sub of sJson.result) {
            if (sub.verdict === 'OK' && sub.problem) {
              solved.add(`${sub.problem.contestId ?? 'g'}-${sub.problem.index}-${sub.problem.name}`);
            }
          }
          totalSolved = solved.size;
        }
      }

      codeforces = {
        handle: u.handle || 'dinesh2047',
        rating: typeof u.rating === 'number' ? u.rating : 0,
        maxRating: typeof u.maxRating === 'number' ? u.maxRating : 0,
        rank: u.rank ? String(u.rank) : 'Unrated',
        maxRank: u.maxRank ? String(u.maxRank) : 'Unrated',
        contests: history.length,
        totalSolved,
        contribution: typeof u.contribution === 'number' ? u.contribution : 0,
        history,
        source: 'live',
      };
    } catch {
      // Keep unavailable gracefully
    }
  };

  const fetchCodeChef = async () => {
    try {
      const res = await fetch('https://www.codechef.com/users/dineshh2047', {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml',
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      });
      if (!res.ok) return;
      const html = await res.text();

      const ratingMatch = html.match(/class="rating-number">\s*(\d+)/);
      const highestMatch = html.match(/Highest Rating\s*(\d+)/i);
      const starsMatch = html.match(/class="rating-star"[^>]*>([\s\S]*?)<\/div>/);
      const globalMatch = html.match(/<strong>\s*(\d+)\s*<\/strong>\s*Global Rank/i);
      const countryMatch = html.match(/<strong>\s*(\d+)\s*<\/strong>\s*Country Rank/i);
      const solvedMatch = html.match(/Total Problems Solved:\s*(\d+)/i);
      const contestsMatch = html.match(/No\.\s*of Contests Participated:\s*<b>\s*(\d+)/i);

      const starCount = starsMatch ? (starsMatch[1].match(/&#9733;|★/g) || []).length : 0;

      if (ratingMatch || solvedMatch) {
        codechef = {
          handle: 'dineshh2047',
          rating: ratingMatch ? Number(ratingMatch[1]) : null,
          highestRating: highestMatch ? Number(highestMatch[1]) : null,
          stars: starCount > 0 ? `${starCount}★` : null,
          globalRank: globalMatch ? Number(globalMatch[1]).toLocaleString('en-US') : null,
          countryRank: countryMatch ? Number(countryMatch[1]).toLocaleString('en-US') : null,
          totalSolved: solvedMatch ? Number(solvedMatch[1]) : null,
          contests: contestsMatch ? Number(contestsMatch[1]) : null,
          source: 'live',
        };
      }
    } catch {
      // Keep unavailable gracefully
    }
  };

  const fetchGFG = async () => {
    try {
      const res = await fetch('https://geeks-for-geeks-api.vercel.app/dinesh2047', {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6500),
      });
      if (res.ok) {
        const d = await res.json();
        const info = d?.info;
        const solvedStats = d?.solvedStats;
        if (info && (info.totalProblemsSolved !== undefined || info.codingScore !== undefined)) {
          gfg = {
            handle: 'dinesh2047',
            codingScore: Number(info.codingScore ?? 0),
            totalSolved: Number(info.totalProblemsSolved ?? 0),
            currentStreak: Number(info.currentStreak ?? 0),
            maxStreak: Number(info.maxStreak ?? 0),
            instituteRank: info.instituteRank ? String(info.instituteRank) : null,
            schoolSolved: Number(solvedStats?.school?.count ?? 0),
            basicSolved: Number(solvedStats?.basic?.count ?? 0),
            easySolved: Number(solvedStats?.easy?.count ?? 0),
            mediumSolved: Number(solvedStats?.medium?.count ?? 0),
            hardSolved: Number(solvedStats?.hard?.count ?? 0),
            source: 'live',
          };
          return;
        }
      }
    } catch {
      // Fallback attempt below
    }

    try {
      const res2 = await fetch(
        'https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=dinesh2047',
        {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(6000),
        }
      );
      if (!res2.ok) return;
      const j = await res2.json();
      const d = j?.data;
      if (!d) return;
      gfg = {
        handle: 'dinesh2047',
        codingScore: typeof d.score === 'number' ? d.score : Number(d.score) || null,
        totalSolved:
          typeof d.total_problems_solved === 'number'
            ? d.total_problems_solved
            : Number(d.total_problems_solved) || null,
        currentStreak: Number(d.pod_solved_current_streak) || null,
        maxStreak: Number(d.pod_solved_longest_streak) || null,
        instituteRank: d.institute_rank ? String(d.institute_rank) : null,
        schoolSolved: null,
        basicSolved: null,
        easySolved: null,
        mediumSolved: null,
        hardSolved: null,
        source: 'live',
      };
    } catch {
      // Keep unavailable gracefully
    }
  };

  const fetchGitHub = async () => {
    try {
      const ghRes = await fetch('https://api.github.com/users/dinesh-2047', {
        headers: { 'User-Agent': 'dinesh-portfolio-app' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      });
      if (!ghRes.ok) return;
      const gh = await ghRes.json();
      if (typeof gh.public_repos === 'number') {
        github = {
          publicRepos: gh.public_repos,
          followers: gh.followers ?? github.followers,
          following: gh.following ?? github.following,
          source: 'live',
        };
      }
    } catch {
      // Fallback to verified snapshot
    }
  };

  await Promise.all([
    fetchLeetCode(),
    fetchCodeforces(),
    fetchCodeChef(),
    fetchGFG(),
    fetchGitHub(),
  ]);

  return NextResponse.json({
    leetcode,
    codechef,
    gfg,
    codeforces,
    github,
    updatedAt: new Date().toISOString(),
  });
}
