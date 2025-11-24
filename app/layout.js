import './globals.css';
import NavBar from '../components/NavBar';
import ThemeProviders from '../components/ThemeProviders';

export const metadata = {
  title: 'Guitar Learning Hub',
  description: 'Beginner-friendly guitar lessons, songs, and tutorials',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProviders>
          <div className="flex min-h-screen flex-col">
            <NavBar />
            <main className="flex-1 container-padding py-8 max-w-6xl mx-auto w-full">
              {children}
            </main>
            <footer className="container-padding py-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-600 dark:text-gray-400">
              <div className="max-w-6xl mx-auto">
                <p>? {new Date().getFullYear()} Guitar Learning Hub. Built for beginners.</p>
              </div>
            </footer>
          </div>
        </ThemeProviders>
      </body>
    </html>
  );
}

