import ChordDiagram from '../../components/ChordDiagram';
import { headers } from 'next/headers';

async function getSongs() {
  try {
    const h = headers();
    const host = h.get('host');
    const protocol = process.env.VERCEL ? 'https' : 'http';
    const base = host ? `${protocol}://${host}` : '';
    const res = await fetch(`${base}/api/songs`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error('Failed to fetch songs');
    return res.json();
  } catch {
    return [];
  }
}

export default async function SongChordsPage() {
  const songs = await getSongs();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Song Chords</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Simple chord charts with helpful tips for beginners.
        </p>
      </header>

      <div className="space-y-6">
        {songs.map((song) => (
          <article key={song.id} className="card">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{song.title}</h2>
                {song.tip ? <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{song.tip}</p> : null}
              </div>
              <div className="flex flex-wrap gap-4">
                {song.chords.map((chord) => (
                  <ChordDiagram key={chord.name} name={chord.name} strings={chord.strings} />
                ))}
              </div>
            </div>
            {song.progression ? (
              <p className="mt-4 text-sm text-gray-700 dark:text-gray-200">
                Progression: <span className="font-mono">{song.progression}</span>
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

