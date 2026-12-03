// Build-time read of the public YouTube RSS feed. Never throws: falls back to the last good result.
import { site, hideVideoTitles } from '../data/site';

export type Video = { id: string; title: string; published: string; thumb: string; url: string };

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");

export function parseFeed(xml: string): Video[] {
  const entries = xml.split('<entry>').slice(1);
  return entries
    .map((e) => {
      const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = e.match(/<title>([^<]*)<\/title>/)?.[1];
      const published = e.match(/<published>([^<]+)<\/published>/)?.[1];
      if (!id || !title || !published) return null;
      return {
        id,
        title: decode(title).replace(/\s+/g, ' ').trim(),
        published,
        thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`,
        short: /#shorts/i.test(title),
      };
    })
    .filter(Boolean)
    // Shorts are vertical: they break 16:9 cards, so the site lists long-form videos only.
    .filter((v: any) => !v.short)
    // Content guardrail: never surface titles that read as health claims (see hideVideoTitles).
    .filter((v: any) => !hideVideoTitles.test(v.title))
    .map(({ short, ...v }: any) => v) as Video[];
}

let cache: Video[] | null = null;

export async function getVideos(limit = 9): Promise<Video[]> {
  if (cache) return cache.slice(0, limit);
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const list = parseFeed(await res.text());
    if (list.length) {
      cache = list;
      return list.slice(0, limit);
    }
  } catch {
    // fall through to the section being hidden: the build must not break
  }
  return [];
}
