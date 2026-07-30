const assetOrigin = (
  process.env.NEXT_PUBLIC_ASSET_ORIGIN ?? "https://www.noureldeendev.me"
).replace(/\/$/, "");

export function assetUrl(path: string) {
  return `${assetOrigin}${path.startsWith("/") ? path : `/${path}`}`;
}
