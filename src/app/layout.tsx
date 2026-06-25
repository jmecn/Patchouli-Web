import type { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { getSiteConfig } from '@/lib/site-config';
import './global.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  const { basePath } = getSiteConfig();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={`${basePath}/assets/icons/icons.css`} />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <RootProvider search={{ enabled: false }}>
            <div className="fg-theme-toggle">
              <ThemeToggle />
            </div>
            {children}
          </RootProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
