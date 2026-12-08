import Link from '@/components/Link';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Tools',
  description: 'All the tools I&apos;ve made.',
};


export default function Page() {
  return (
    <main className="p-4 text-black dark:text-white">
      <p><Link t="home" l="/"/> / tools</p><br/>
      Here are some tools I&apos;ve made. I&apos;ll add more in the future.<br/>
      At some point I needed all these tools so I created them out of necessity.<br/>
      I frequently came across the same problems or use cases,<br/>
      and most of the websites didn&apos;t exist yet or was sufficient, so I built them myself.<br/><br/>
      <Link t="Greatest Common Factor Calculator" l="/tools/GCF-Calc"/><br/>
    </main>
  );
}