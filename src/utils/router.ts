import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { view: 'gallery' }
  | { view: 'detail'; slug: string }
  | { view: 'demo'; slug: string }
  | { view: 'demo-frame'; slug: string };

export function getAppBasePath(): string {
  const raw = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
  if (raw === '/' || raw === './') return '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.replace(/\/+$/, '');
}

export function stripBasePath(pathname: string, basePath: string = getAppBasePath()): string {
  const normalizedBase = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  if (normalizedBase && (pathname === normalizedBase || pathname.startsWith(`${normalizedBase}/`))) {
    const stripped = pathname.slice(normalizedBase.length);
    return stripped || '/';
  }
  return pathname || '/';
}

export function withBasePath(appPath: string, basePath: string = getAppBasePath()): string {
  const normalizedBase = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  const normalizedApp = appPath.startsWith('/') ? appPath : `/${appPath}`;
  if (!normalizedBase) return normalizedApp;
  if (normalizedApp === normalizedBase || normalizedApp.startsWith(`${normalizedBase}/`)) {
    return normalizedApp;
  }
  return normalizedApp === '/' ? `${normalizedBase}/` : `${normalizedBase}${normalizedApp}`;
}

export function parseRoute(pathname: string, basePath: string = getAppBasePath()): AppRoute {
  const relativePath = stripBasePath(pathname, basePath);
  const cleaned = relativePath.replace(/\/+$/, '') || '/';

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

export function buildDetailPath(slug: string, basePath: string = getAppBasePath()): string {
  return withBasePath(`/templates/${slug}`, basePath);
}

export function buildDemoPath(slug: string, basePath: string = getAppBasePath()): string {
  return withBasePath(`/demo/${slug}`, basePath);
}

export function buildDemoFramePath(slug: string, basePath: string = getAppBasePath()): string {
  return withBasePath(`/demo-frame/${slug}`, basePath);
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
    const resolvedPath = withBasePath(nextPath);
    if (window.location.pathname !== resolvedPath) {
      window.history.pushState({}, '', resolvedPath);
      setPathname(resolvedPath);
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
