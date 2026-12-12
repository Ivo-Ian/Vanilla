import { AppHeader } from './AppHeader';
import { AppFooter } from './AppFooter';
import { SeoMeta } from './SeoMeta';

export function Layout({
  children,
  title,
  description,
}: {
  children: React.ReactNode;
  title?: string;
  description?: string;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <SeoMeta title={title} description={description} />
      <AppHeader />
      <main className="flex-grow">{children}</main>
      <AppFooter />
    </div>
  );
}
