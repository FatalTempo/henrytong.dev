import Link from '@/components/Link';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Projects',
  description: 'All the projects I&apos;ve made.',
};


export default function Page() {
  return (
    <main className="p-4 text-black dark:text-white">
      Some random, some not, most of them appear to me in the shower anyway.<br/>
      Some fun, some useful, some just for learning<br/>
      Like neal.fun... or random games... whatever comes to mind.<br/>
      Or some just to learn new things, like a new language or framework to strengthen my skills.<br/>
      Check out all of them anyway.<br/>
    </main>
  );
}