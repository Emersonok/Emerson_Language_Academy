import './globals.css';
import type { ReactNode } from 'react';
export const metadata={title:'Emerson Language Academy',description:'English and French learning portal'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
