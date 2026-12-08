import Link from '@/components/Link';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Projects',
  description: 'All the projects I&apos;ve made.',
};


export default function Page() {
  return (
    <main className="p-4 text-black dark:text-white">
      No projects here yet... but I do have ideas...<br/>
    </main>
  );
}