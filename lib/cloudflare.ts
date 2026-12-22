export function resolveMediaUrl(src: string, options?: { width?: number; quality?: number }): string {
  const cfDelivery = process.env.NEXT_PUBLIC_CLOUDFLARE_IMAGE_DELIVERY_URL?.trim();
  const r2Base = process.env.CLOUDFLARE_R2_PUBLIC_URL?.trim();

  if (!src) return '/images/hero-luxury-ring.jpg';

  // External Sanity or HTTPS assets pass through directly
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  // Optional Cloudflare Image Resizing path when configured in deployment environment
  if (cfDelivery && options?.width) {
    const cleanBase = cfDelivery.replace(/\/$/, '');
    const normalizedSrc = src.startsWith('/') ? src : `/${src}`;
    const q = options.quality ?? 85;
    return `${cleanBase}/cdn-cgi/image/width=${options.width},quality=${q},format=auto${normalizedSrc}`;
  }

  // Optional Cloudflare R2 asset host for static files
  if (r2Base && !src.startsWith('/')) {
    return `${r2Base.replace(/\/$/, '')}/${src}`;
  }

  return src;
}
