import type { ImageMetadata } from "astro";

// One lookup for case-study cover art, shared by the detail page and the /work list.
// A cover exists the moment src/assets/work/<slug>.png does — adding the file is the
// whole publish step, both languages at once.
const covers = import.meta.glob<{ default: ImageMetadata }>("../assets/work/*.png", {
  eager: true,
});

export function workCover(slug: string): ImageMetadata | undefined {
  return covers[`../assets/work/${slug}.png`]?.default;
}
