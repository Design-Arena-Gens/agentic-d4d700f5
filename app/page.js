export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold title-gradient">
          Learn Guitar the Simple Way
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Video lessons, easy song chords, and clear text tutorials ? all in one place.
        </p>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <a href="/video-lessons" className="card hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold">Video Lessons</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Beginner-friendly lessons that guide your first steps.
          </p>
        </a>
        <a href="/song-chords" className="card hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold">Song Chords</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Play simple songs with easy chord charts and tips.
          </p>
        </a>
        <a href="/text-lessons" className="card hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold">Text Lessons</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Clear explanations on technique, rhythm, and tuning.
          </p>
        </a>
      </section>
    </div>
  );
}

