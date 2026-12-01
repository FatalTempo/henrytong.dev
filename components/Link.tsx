import Link from 'next/link';

export default function F({t,l}:{t:string,l:string}) {return <Link href={l} className="text-[#3b83f6] hover:underline">{t}</Link>}