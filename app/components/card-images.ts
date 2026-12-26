// Source pixel widths are checked against the originals by card-images.test.mjs.
// Unknown files, including CMS uploads, never go through the thumbnail route.
const cards = new Map<string, number>([
  ["/media/works/language-god-exhibition-16x9.png", 1672],
  ["/media/works/reality-goes-live-16x9.png", 1672],
  ["/media/public-activity/agent-for-truth-hackathon.jpg", 1920],
  ["/media/books/stillness-is-a-language/cover-zh.jpg", 1600],
  ["/media/books/stillness-is-a-language/cover-en.jpg", 1600],
  ["/media/mlpr/GP3027-MLPR-2026-acceptance-page-1.png", 1654],
  ["/media/icaisg/HF2007-ICAISG-2026-Acceptance-Notification-page-1.png", 1489],
  ["/media/works/five-axes-return.webp", 720],
  ["/media/works/show-me-the-structure.webp", 1280],
  ["/media/works/model-bubble.webp", 1280],
]);

const cardWidths = [128, 256, 384, 640, 828, 1080, 1200];

export function cardSrcSet(src: string) {
  const original = /^\/media\/anchors-v3\/[a-z-]+\.webp$/.test(src) ? 900 : cards.get(src);
  if (!original) return undefined;
  const url = "/_vinext/image?url=" + encodeURIComponent(src);
  const candidates = cardWidths
    .filter((w) => w < original)
    .map((w) => `${url}&w=${w}&q=75 ${w}w`);
  return [...candidates, `${src} ${original}w`].join(", ");
}
