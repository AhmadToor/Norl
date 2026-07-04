"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const DynamicLogo: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(currentTheme === 'dark');
    };

    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'], 
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Link href="/" className="flex items-center">
      <Image
        src={isDarkMode ? "/dark-hori-logo.png" : "/hori-logo.png"}
        alt="Norl Tools"
        width={200}
        height={250}
        priority
        className="h-9 w-auto object-contain sm:h-10"
      />
    </Link>
  );
};