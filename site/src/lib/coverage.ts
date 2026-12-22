// Press coverage of the display.
//
// Lives here rather than on the press page because each year's page also shows
// the stories from that season. Every `date` was verified against the source
// (article datePublished, YouTube uploadDate, or the date in the URL path) —
// do not guess one in, since these values also feed structured data. The same
// goes for `byline` and `image`: both were read off the story itself (its
// byline and og:image, or the YouTube thumbnail), never inferred.

import { isoDate } from './displayYears';
import { DISPLAY } from './site';

export type CoverageType = 'segment' | 'podcast' | 'article' | 'social';

export interface Coverage {
  outlet: string;
  title: string;
  url: string;
  /** ISO date, as published. */
  date: string;
  type: CoverageType;
  note?: string;
  /** The journalist's byline (or a podcast's hosts), when the story carries one. Feeds schema.org author. */
  byline?: string | string[];
  /** The story's own lead image, when it has one. Preferred over the page hero. */
  image?: string;
  /** Manual placement within its year: higher goes first. Defaults to 0; ties sort newest first. */
  rank?: number;
}

export const COVERAGE_LABEL: Record<CoverageType, string> = {
  segment: 'TV',
  podcast: 'Podcast',
  article: 'Article',
  social: 'Social',
};

export const coverage: Coverage[] = [
  {
    outlet: 'WLWT 5',
    title: 'This interactive Butler County display is a holiday favorite',
    url: 'https://www.wlwt.com/article/holiday-lights-devon-drive-liberty-township/74764835',
    // Published 7:10 PM EST on the 21st (the page's UTC timestamp reads the 22nd).
    date: '2026-12-21',
    type: 'article',
    image:
      'https://kubrick.htvapps.com/htv-prod/images/818238ae-d8ff-4b32-b28a-70f65f39fa07.png?crop=1.00xw%3A0.975xh%3B0%2C0.0254xh&resize=1200%3A*',
  },
  {
    outlet: 'Sharefax Credit Union',
    title: 'Episode 13: Greg Hormann on His 75,000 Christmas Lights, Crazy Tech Terms, and Fun Holiday Trivia!',
    url: 'https://www.youtube.com/watch?v=neDOn9u6l4w',
    rank: 1,
    // Uploaded 2026-12-12 but scheduled to go public on the 14th.
    date: '2026-12-14',
    type: 'podcast',
    byline: ['Paris Cremeans', 'Adam Evans'],
    image: 'https://i.ytimg.com/vi/neDOn9u6l4w/maxresdefault.jpg',
  },
  {
    outlet: 'WKRC Local 12',
    title: 'Elaborate electronic lights display shines for Liberty Township neighborhood',
    url: 'https://www.facebook.com/reel/1886270309239537',
    rank: 3,
    date: '2026-12-14',
    type: 'segment',
    byline: 'Bob Herzog',
    // Facebook's own thumbnail URL expires, so a copy is hosted here.
    image: 'https://thehormanns.net/christmas/2026/wkrc_herzog_segment_reel.jpg',
  },
  {
    outlet: 'WKRC Local 12',
    title: "It's beginning to look a lot like pixels!",
    url: 'https://www.facebook.com/reel/1174358381643723',
    rank: 2,
    date: '2026-12-14',
    type: 'social',
    note: "Bob Herzog's own Facebook reel from his visit to the display.",
    byline: 'Bob Herzog',
    // Facebook's own thumbnail URL expires, so a copy is hosted here.
    image: 'https://thehormanns.net/christmas/2026/wkrc_herzog_pixels_reel.jpg',
  },
  {
    outlet: 'WKRC Local 12',
    title: 'Fiona tribute lights up Liberty Township',
    url: 'https://www.facebook.com/reel/1494911859174511',
    date: '2026-11-20',
    type: 'segment',
    note: 'Loving tributes to Fiona have poured in over the past two days, and one of the most unique is lighting up Liberty Township in Butler County for the holiday season.',
    byline: 'Daniel Zivian',
    // Facebook's own thumbnail URL expires, so a copy is hosted here.
    image: 'https://thehormanns.net/christmas/2026/wkrc_fiona_tribute_reel.jpg',
  },
  {
    outlet: 'WKRC Local 12',
    title: 'Long-running Tri-State light display featuring Fiona to include special tribute',
    url: 'https://local12.com/news/local/long-running-light-display-featuring-fiona-to-include-special-tribute-christmas-holiday-season-led-lights-hippo-iconic-cincinnati-liberty-township-butler-county-music-sync-radio-station-zoo',
    date: '2026-11-20',
    type: 'article',
    byline: 'Daniel Zivian',
    image:
      'https://local12.com/resources/media2/16x9/1280/1320/center/90/88b3c4fd-f391-47ca-8681-8a8b9e0e32fc-ea70a8380a1d4a97b2c304b451921d0b.png',
  },
  {
    outlet: 'Lakota East Spark',
    title: 'Story Behind the Lights',
    url: 'https://lakotaeastsparkonline.com/story-behind-the-lights/',
    date: '2025-12-29',
    type: 'article',
    note: 'A long-form student feature by Madison Cline on how the display came together.',
    byline: 'Madison Cline',
    image: 'https://lakotaeastsparkonline.com/wp-content/uploads/2025/12/lightsyay-1200x531.jpg',
  },
  {
    outlet: 'Cincy Xmas Lights',
    title: 'Featured on Cincy Xmas Lights',
    url: 'https://www.facebook.com/watch/?v=1381945109428225',
    date: '2025-12-22',
    type: 'social',
    note: 'A Facebook community with more than 36,000 followers that highlights Christmas displays around Cincinnati.',
  },
  {
    outlet: 'The Cincinnati Enquirer',
    title: 'Christmas lights near me: Cincinnati homes decorated for the holidays',
    url: 'https://www.cincinnati.com/story/entertainment/2024/12/21/christmas-lights-near-me-cincinnati-homes-decorated-for-the-holidays/77104341007/',
    date: '2024-12-21',
    type: 'article',
    byline: 'Jordan Kellogg',
    image:
      'https://www.cincinnati.com/gcdn/authoring/authoring-images/2024/12/20/PCIN/77104549007-img-6736.jpeg?crop=4025,2262,x0,y0&width=3200&height=1799&format=pjpg&auto=webp',
  },
  {
    outlet: 'WKRC Local 12',
    title: "Bob Herzog visits Christmas at the Hormann's",
    url: 'https://www.youtube.com/watch?v=sJhgrT7oHVo',
    date: '2023-12-21',
    type: 'segment',
    byline: 'Bob Herzog',
    image: 'https://i.ytimg.com/vi/sJhgrT7oHVo/hqdefault.jpg',
  },
  {
    outlet: 'WLWT 5',
    title: '25 Nights of Lights: The best-dressed Christmas homes around Cincinnati',
    url: 'https://www.wlwt.com/article/christmas-lights-cincinnati-list/45975101',
    date: '2023-12-04',
    type: 'article',
    byline: 'Emily Sanderson',
    image:
      'https://kubrick.htvapps.com/htv-prod-media.s3.amazonaws.com/images/lights-656e0bdde7d99.png?crop=1.00xw%3A1.00xh%3B0%2C0&resize=1200%3A*',
  },
  {
    outlet: 'WLWT 5',
    title: "Create your own display at this home's high tech Christmas light show in Liberty Township",
    url: 'https://www.youtube.com/watch?v=KFL8tMQSX0Q',
    date: '2023-12-01',
    type: 'segment',
    image: 'https://i.ytimg.com/vi/KFL8tMQSX0Q/maxresdefault.jpg',
  },
  {
    outlet: 'FOX19 NOW',
    title: "Catherine's Celebration of Lights: Christmas at the Hormanns",
    url: 'https://www.youtube.com/watch?v=CzXgFfJLD0k',
    date: '2023-11-22',
    type: 'segment',
    byline: 'Catherine Bodak',
    image: 'https://i.ytimg.com/vi/CzXgFfJLD0k/maxresdefault.jpg',
  },
  {
    outlet: 'FOX19 NOW',
    title: 'Live broadcast from the display',
    url: 'https://www.youtube.com/watch?v=cqIseHP-Axw',
    date: '2023-11-22',
    type: 'segment',
    byline: 'Catherine Bodak',
    image: 'https://i.ytimg.com/vi/cqIseHP-Axw/hqdefault.jpg',
  },
  {
    outlet: 'WLWT 5',
    title: 'You get to control the show at this Christmas lights display in Liberty Township',
    url: 'https://www.wlwt.com/article/you-get-to-control-the-show-at-this-christmas-lights-display-in-liberty-township/38398417',
    date: '2021-12-01',
    type: 'article',
    image:
      'https://kubrick.htvapps.com/htv-prod-media.s3.amazonaws.com/images/xmas-1638360056.jpg?crop=0.944xw%3A1.00xh%3B0.0288xw%2C0&resize=1200%3A*',
  },
];

export const coverageYear = (c: Coverage): number => Number(c.date.slice(0, 4));

/** Highest rank first, then newest first. */
const byRankThenDate = (a: Coverage, b: Coverage) =>
  (b.rank ?? 0) - (a.rank ?? 0) || b.date.localeCompare(a.date);

/** Every story that ran during a given season. */
export function coverageFor(year: number): Coverage[] {
  return coverage.filter(c => coverageYear(c) === year).sort(byRankThenDate);
}

/** All coverage, grouped by the year the story actually ran, newest first. */
export function coverageByYear(): { year: number; items: Coverage[] }[] {
  return [...new Set(coverage.map(coverageYear))]
    .sort((a, b) => b - a)
    .map(year => ({ year, items: coverageFor(year) }));
}

/** Turns a YouTube watch URL into its embed-page equivalent, for VideoObject.embedUrl. */
function youtubeEmbedUrl(url: string): string | undefined {
  const id = url.match(/[?&]v=([^&]+)/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : undefined;
}

/** Segments and podcast episodes are both videos as far as schema.org is concerned. */
const isVideo = (c: Coverage) => c.type === 'segment' || c.type === 'podcast';

/** schema.org nodes for a set of stories, for use in a page's @graph. */
export function coverageSchema(items: Coverage[], fallbackImage?: string) {
  return items.map(c => {
    const image = c.image ?? fallbackImage;
    return {
      '@type':
        isVideo(c) ? 'VideoObject' : c.type === 'social' ? 'SocialMediaPosting' : 'NewsArticle',
      name: c.title,
      ...(isVideo(c) ? {} : { headline: c.title }),
      url: c.url,
      ...(isVideo(c)
        ? { uploadDate: isoDate(c.date), contentUrl: c.url, ...(youtubeEmbedUrl(c.url) ? { embedUrl: youtubeEmbedUrl(c.url) } : {}) }
        : { datePublished: isoDate(c.date) }),
      author: Array.isArray(c.byline)
        ? c.byline.map(name => ({ '@type': 'Person', name }))
        : c.byline
        ? { '@type': 'Person', name: c.byline }
        : { '@type': 'Organization', name: c.outlet },
      publisher: { '@type': 'Organization', name: c.outlet },
      ...(image
        ? isVideo(c)
          ? { thumbnailUrl: image, description: `${c.outlet} coverage of ${DISPLAY.name}.` }
          : { image }
        : {}),
    };
  });
}
