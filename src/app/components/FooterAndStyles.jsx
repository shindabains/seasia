'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import dynamic from 'next/dynamic';

const Footer = dynamic(() => import("@/app/components/Footer"), {
  ssr: false,
});

const FooterAndStyles = () => {
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === '/contact') {
            document.body.style.backgroundColor = 'white';
        } else {
            document.body.style.backgroundColor = '';
        }

        return () => {
            document.body.style.backgroundColor = '';
        };
    }, [pathname]);

    if (pathname === '/contact') {
        return null;
    }

    return <Footer />;
};

export default FooterAndStyles;
