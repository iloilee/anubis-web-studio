import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { view: 'gallery' }
  | { view: 'detail'; slug: string }
  | { view: 'demo'; slug: string }
  | { view: 'demo-frame'; slug: string };

export function parseRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';

  const detailMatch = cleaned.match(/^\/templates\/([a-z0-9-]+)$/i);
  if (detailMatch) {
    return { view: 'detail', slug: detailMatch[1].toLowerCase() };
  }

  const demoMatch = cleaned.match(/^\/demo\/([a-z0-9-]+)$/i);
  if (demoMatch) {
    return { view: 'demo', slug: demoMatch[1].toLowerCase() };
  }

  const demoFrameMatch = cleaned.match(/^\/demo-frame\/([a-z0-9-]+)$/i);
  if (demoFrameMatch) {
    return { view: 'demo-frame', slug: demoFrameMatch[1].toLowerCase() };
  }

  return { view: 'gallery' };
}

export function buildDetailPath(slug: string): string {
  return `/templates/${slug}`;
}

export function buildDemoPath(slug: string): string {
  return `/demo/${slug}`;
}

export function buildDemoFramePath(slug: string): string {
  return `/demo-frame/${slug}`;
}

export function useAppRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextPath: string, options?: { scrollTop?: boolean }) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
    }
    if (options?.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  return {
    route: parseRoute(pathname),
    pathname,
    navigate,
  };
}
