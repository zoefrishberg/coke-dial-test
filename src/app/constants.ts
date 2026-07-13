export type DialTestVideoSlug =
  | "coca-cola-secret-santa"
  | "coca-cola-holidays"
  | "coca-cola-share-a-coke"
  | "coca-cola-zero-best-coke"
  | "coca-cola-zero-fight-song"
  | "diet-coke-ad-break"
  | "diet-coke-ponytail"
  | "diet-coke-typo";
export type DialTestVideoFormat = "mp4" | "hls";

export interface DialTestVideo {
  slug: DialTestVideoSlug;
  title: string;
  src: string;
  format: DialTestVideoFormat;
}

export interface ResolvedDialTestVideo extends DialTestVideo {
  requestedSlug: string | null;
  usedFallback: boolean;
}

export const DEFAULT_DIAL_TEST_VIDEO_SLUG: DialTestVideoSlug = "coca-cola-secret-santa";

// The bucket is named "coke demo" (with a space). The percent-encoded form
// ("coke%20demo") is what actually resolves, so the %20 is stored verbatim
// and must NOT be stripped, renamed, or "cleaned up".
const SUPABASE_VIDEO_BASE =
  "https://vkfnbrwrdvmulnkkwklp.supabase.co/storage/v1/object/public/coke%20demo";

// Coke demo — 8 videos, monadic design (one video per Lucid cell via
// `?video=` slug). All clips are mp4 in the public "coke demo" Supabase
// Storage bucket.
export const DIAL_TEST_VIDEOS: Record<DialTestVideoSlug, DialTestVideo> = {
  "coca-cola-secret-santa": {
    slug: "coca-cola-secret-santa",
    title: "Coca-Cola — Secret Santa 2024",
    src: `${SUPABASE_VIDEO_BASE}/Coca-Cola%20-%20Secret%20Santa%202024.mp4`,
    format: "mp4",
  },
  "coca-cola-holidays": {
    slug: "coca-cola-holidays",
    title: "Coca-Cola — Holidays Are Coming",
    src: `${SUPABASE_VIDEO_BASE}/Coca-Cola%20Holidays%20Are%20Coming.mp4`,
    format: "mp4",
  },
  "coca-cola-share-a-coke": {
    slug: "coca-cola-share-a-coke",
    title: "Coca-Cola — Who Will You Share A Coke With",
    src: `${SUPABASE_VIDEO_BASE}/Coca-Cola%20Who%20will%20you%20Share%20A%20Coke%20with.mp4`,
    format: "mp4",
  },
  "coca-cola-zero-best-coke": {
    slug: "coca-cola-zero-best-coke",
    title: "Coca-Cola Zero Sugar — Best Coke Ever",
    src: `${SUPABASE_VIDEO_BASE}/Coca-Cola%20Zero%20Sugar.%20Best%20Coke%20Ever%20Yes%20No.mp4`,
    format: "mp4",
  },
  "coca-cola-zero-fight-song": {
    slug: "coca-cola-zero-fight-song",
    title: "Coca-Cola Zero Sugar — Fight Song",
    src: `${SUPABASE_VIDEO_BASE}/Coca-Cola%20Zero%20Sugar.%20Fight%20Song.mp4`,
    format: "mp4",
  },
  "diet-coke-ad-break": {
    slug: "diet-coke-ad-break",
    title: "Diet Coke — Ad Break Break",
    src: `${SUPABASE_VIDEO_BASE}/Diet%20Coke%20_%20Ad%20Break%20Break.mp4`,
    format: "mp4",
  },
  "diet-coke-ponytail": {
    slug: "diet-coke-ponytail",
    title: "Diet Coke — Know The Signs: Ponytail",
    src: `${SUPABASE_VIDEO_BASE}/Diet%20Coke%20_%20Know%20The%20Signs%20_%20Ponytail.mp4`,
    format: "mp4",
  },
  "diet-coke-typo": {
    slug: "diet-coke-typo",
    title: "Diet Coke — Know The Signs: Typo",
    src: `${SUPABASE_VIDEO_BASE}/Diet%20Coke%20_%20Know%20The%20Signs%20_%20Typo.mp4`,
    format: "mp4",
  },
};

export function resolveDialTestVideo(
  requestedSlug: string | null
): ResolvedDialTestVideo {
  const normalizedSlug = requestedSlug?.trim().toLowerCase() || null;
  const video =
    normalizedSlug && normalizedSlug in DIAL_TEST_VIDEOS
      ? DIAL_TEST_VIDEOS[normalizedSlug as DialTestVideoSlug]
      : DIAL_TEST_VIDEOS[DEFAULT_DIAL_TEST_VIDEO_SLUG];

  return {
    ...video,
    requestedSlug,
    usedFallback: video.slug !== normalizedSlug,
  };
}

export function getDialTestVideoMetadata(video: ResolvedDialTestVideo) {
  return {
    slug: video.slug,
    title: video.title,
    src: video.src,
    format: video.format,
    requestedSlug: video.requestedSlug,
    usedFallback: video.usedFallback,
  };
}

export function getDialTestVideoFeedbackFields(video: ResolvedDialTestVideo) {
  return {
    videoSlug: video.slug,
    videoTitle: video.title,
    videoSrc: video.src,
    videoFormat: video.format,
    videoRequestedSlug: video.requestedSlug,
    videoUsedFallback: video.usedFallback,
  };
}
