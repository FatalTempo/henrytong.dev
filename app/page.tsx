import Link from '@/components/Link';
import A from '@/components/A';

export default function Home() {
  return (
    <main className="p-4 text-black dark:text-white pt-10">
      Hi I am Henry Tong, a CS student.<br/>
      <h1 className="text-xl font-bold">Links</h1>
      
      <A t="linkedin" l="linkedin.com/in/henrytongdev"/><br/>
      <A t="github" l="github.com/FatalTempo"/><br/>
      home / <Link t="tools" l="/tools"/><br/>
      home / <Link t="projects" l="/projects"/><br/>
      <A t="henry@henrytong.dev" l="mailto:henry@henrytong.dev" p/>
      
      <h1 className="text-xl font-bold pt-20">About Me</h1>
      Self taught since middle school (doesnt mean anything im still dumb)<br/>
      I love coding and problem solving. And I love learning through projects. Especially when I can make something that is both useful and fun.<br/><br/>

      My goal is to make projects people will genuinely find useful and use.<br/><br/>

      Yes I know my website is a lil ugly rn with no styling, but I will fix that later. I just wanted to get this up and running.<br/>
      I do have an idea of what I want my website to look like, but I am focused on projects instead.<br/>
      I will be adding more content and features in the future, so stay tuned.<br/><br/>

      I swear it won&apos;t stay this black and white theme forever :sob:
    </main>
  );
}
