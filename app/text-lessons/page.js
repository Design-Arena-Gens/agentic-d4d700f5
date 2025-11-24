import { headers } from 'next/headers';

async function getTexts() {
  try {
    const h = headers();
    const host = h.get('host');
    const protocol = process.env.VERCEL ? 'https' : 'http';
    const base = host ? `${protocol}://${host}` : '';
    const res = await fetch(`${base}/api/texts`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error('Failed to fetch text lessons');
    return res.json();
  } catch {
    return [];
  }
}

export default async function TextLessonsPage() {
  const lessons = await getTexts();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Text Lessons</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Clear tutorials on technique, rhythm, tuning, and more.
        </p>
      </header>

      <div className="grid gap-6">
        {lessons.map((lesson) => (
          <article key={lesson.id} className="card">
            <h2 className="text-xl font-semibold">{lesson.title}</h2>
            {lesson.summary ? (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{lesson.summary}</p>
            ) : null}
            <div className="prose dark:prose-invert max-w-none mt-4">
              {lesson.content.split('\n').map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

