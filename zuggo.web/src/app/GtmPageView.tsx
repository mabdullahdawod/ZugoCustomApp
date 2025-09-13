'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type GTMWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

export default function GtmPageView() {
  const pathname = usePathname();

  useEffect(() => {
    const win = window as GTMWindow;
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: 'pageview',
      pagePath: pathname,
    });
  }, [pathname]);

  return null;
}
