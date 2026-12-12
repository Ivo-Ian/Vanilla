import { useEffect } from 'react';
import { useLocation } from 'react-router';

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoMeta({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const location = useLocation();

  useEffect(() => {
    setMeta('property', 'og:title', title ?? 'Vanilla Royale — Premium Madagascar Vanilla');
    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
    }
    setMeta('property', 'og:url', `https://vanillaroyale.mg${location.pathname}`);
  }, [title, description, location.pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return null;
}
