import { Suspense } from "react";
import { InputBox } from "./InputBox";
import Link from '../../../components/Link';
import A from '../../../components/A';

type PageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Calculator({ searchParams }: PageProps) {
    const { n } = await searchParams;
    const queryText = (Array.isArray(n) ? n[0] : n)?.replace(/\./g, ' ') ?? '';
    return <InputBox key={queryText} initialText={queryText}/>;
}

export default function Page({ searchParams }: PageProps) {
    return (
        <main className="p-4 text-black dark:text-white">
            <p><Link t="home" l="/"/> / <Link t="tools" l="/tools"/> / GCD-Calc</p>
            <p className="text-2xl font-bold">Greatest Common Factor Calculator</p><br/>
            <Suspense fallback={<p>Loading calculator...</p>}>
                <Calculator searchParams={searchParams}/>
            </Suspense><br/>
            <br/><br/>
            Inspired by <A t="calculatorsoup.com" l="https://www.calculatorsoup.com/calculators/math/gcf.php"/> and <A t="calculator.net" l="https://www.calculator.net/gcf-calculator.html"/><br/>
            I had issues with all these online calculators. I wanted simple and fast, so I made my own.<br/><br/>
            Styling doesn&apos;t matter, functionality does.<br/><br/>
            How it works in the browser:<br/>
            For numbers <b>below</b> the 32-bit limit, it optimizes with <A t="Stein&apos;s binary algorithm" l="https://w.wiki/3BZHc"/><br/>
            For numbers <b>above</b> the 32-bit limit, it falls back to the <A t="Euclidean algorithm" l="https://w.wiki/QDV"/>.<br/>
        </main>
    );
}