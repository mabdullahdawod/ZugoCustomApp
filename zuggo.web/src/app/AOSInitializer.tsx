'use client';

import { useEffect } from 'react';

type AOSNamespace = {
  AOS?: { init: (options?: { once?: boolean }) => void };
};

export default function AOSInitializer() {
  useEffect(() => {
    const aos = (window as unknown as AOSNamespace).AOS;
    aos?.init({ once: true });
  }, []);
  return null;
}
