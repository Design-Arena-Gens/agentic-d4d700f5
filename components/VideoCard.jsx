'use client';
export default function VideoCard({ title, videoId, description }) {
  return (
    <article className="card">
      <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      {description ? (
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{description}</p>
      ) : null}
    </article>
  );
}

