import React from 'react';

function getYouTubeVideo(node) {
  if (node?.children?.length !== 1) return null;

  const [link] = node.children;
  if (link.tagName !== 'a' || link.properties?.title !== 'YouTube') return null;

  let url;
  try {
    url = new URL(link.properties.href);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;

  let id;
  if (url.hostname === 'youtu.be') {
    id = url.pathname.slice(1);
  } else if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(url.hostname) && url.pathname === '/watch') {
    id = url.searchParams.get('v');
  }

  if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;

  const start = /^(\d{1,6})s?$/.exec(url.searchParams.get('t') || url.searchParams.get('start') || '');
  const embed = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
  if (start) embed.searchParams.set('start', start[1]);

  return { src: embed.href, title: link.children?.[0]?.value || 'YouTube' };
}

export default function BlogParagraph({ node, children }) {
  const video = getYouTubeVideo(node);
  if (video) {
    return (
      <figure className="my-8">
        <iframe
          src={video.src}
          title={video.title}
          className="aspect-video w-full rounded-lg border-0 bg-black"
          loading="lazy"
          allow="encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <figcaption className="mt-2 text-sm">{children}</figcaption>
      </figure>
    );
  }

  return (
    <p className="text-lg leading-relaxed mb-8 text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
      {children}
    </p>
  );
}
