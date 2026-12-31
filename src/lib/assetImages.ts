const assetImages = import.meta.glob("/src/assets/images/**/*.{webp,png,jpg,jpeg,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const normalizeAssetPath = (url: string) => {
  if (!url) {
    return "";
  }

  const normalized = url
    .replace(/^@\//u, "")
    .replace(/^\.\/+/u, "")
    .replace(/^\/+/u, "")
    .replace(/^src\//u, "");

  return `/src/${normalized}`;
};

export const getAssetImage = (url: string): string => {
  const assetKey = normalizeAssetPath(url);

  if (!assetKey) {
    return "";
  }

  const resolvedAsset = assetImages[assetKey];

  if (!resolvedAsset) {
    console.error(`Error loading image: ${url}`);
    return "";
  }

  return resolvedAsset;
};

// The Vite plugin only emits variants in production builds.
const covers: Record<string, number[]> | undefined = import.meta.env.PROJECT_COVERS;

export function getCoverSrcSet(url: string) {
  const widths = covers?.[normalizeAssetPath(url)];
  if (!widths) return undefined;

  const image = getAssetImage(url);
  return widths.map((width, index) => {
    const file = index === widths.length - 1 ? image : image + "." + width + ".webp";
    return file + " " + width + "w";
  }).join(", ");
}

export function getThumbnail(url: string) {
  const image = getAssetImage(url);
  return covers && /\.(webp|png|jpe?g)$/i.test(image) ? image + ".160.webp" : image;
}
