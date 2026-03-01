import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <div className="max-w-[100%] mx-auto mt-[10px]">{children}</div>
    </AppRouterCacheProvider>
  );
}
