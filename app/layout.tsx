import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Campbell | Data & Technology', description: 'Data analytics, software development and AI' };
export default function Layout({children}: {children: React.ReactNode}) { return <html lang="fr"><body>{children}</body></html>; }
