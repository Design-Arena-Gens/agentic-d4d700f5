import VideoCard from '../../components/VideoCard';
import { headers } from 'next/headers';

async function getVideos() {
  try {
    const h = headers();
    const host = h.get('host');
    const protocol = process.env.VERCEL ? 'https' : 'http';
    const base = host ? `${protocol}://${host}` : '';
    const res = await fetch(`${base}/api/videos`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error('Failed to fetch videos');
    return res.json();
  } catch {
    return [];
  }
}

export default async function VideoLessonsPage() {
  const videos = await getVideos();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Video Lessons</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          New lessons update automatically from the connected source.
        </p>
      </header>
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v) => (
          <VideoCard key={v.videoId} {...v} />
        ))}
      </section>
    </div>
  );
}

