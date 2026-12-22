/** Turns a YouTube or Facebook link into its player address, or null when it is neither. */
export function getVideoEmbedUrl(link: string): string | null {
  if (!URL.canParse(link)) return null;
  const url = new URL(link);
  if (url.protocol !== 'https:') return null;

  const host = url.hostname.replace(/^(www|m|web)\./, '');

  if (host === 'youtube.com' || host === 'youtu.be') {
    const id =
      host === 'youtu.be'
        ? url.pathname.slice(1)
        : (url.searchParams.get('v') ??
          url.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)/)?.[1]);
    return id && /^[\w-]{11}$/.test(id)
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
      : null;
  }

  const isFacebookVideo =
    (host === 'facebook.com' &&
      /^\/(watch|reel\/|share\/[vr]\/|.+\/videos\/)/.test(url.pathname)) ||
    (host === 'fb.watch' && url.pathname.length > 1);
  return isFacebookVideo
    ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(link)}`
    : null;
}
