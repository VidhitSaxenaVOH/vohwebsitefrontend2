import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <div>
        <div className="max-w-full mx-auto">{children}</div>
      </div>
    </AppRouterCacheProvider>
  );
}
