'use client'

import { Suspense, use, useCallback, useEffect, useRef, useState } from 'react'
import { factorsOf, gcfFromString } from './GCF'
import { usePathname } from 'next/navigation'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

function SearchParamsInitializer({
    searchParams,
    onResolve,
}: {
    searchParams: SearchParams
    onResolve: (text: string) => void
}) {
    const { n } = use(searchParams)
    const queryText = (Array.isArray(n) ? n[0] : n)?.replace(/\./g, ' ') ?? ''

    useEffect(() => {
        onResolve(queryText)
    }, [onResolve, queryText])

    return null
}

export function InputBox({ searchParams }: { searchParams: SearchParams }) {
    const pathname = usePathname()
    const [text, setText] = useState('')
    const hasEdited = useRef(false)
    const overlayRef = useRef<HTMLDivElement>(null)
    const activeSearchParams = useRef(searchParams)
    const initializeText = useCallback((queryText: string) => {
        if (activeSearchParams.current !== searchParams) {
            activeSearchParams.current = searchParams
            hasEdited.current = false
        }
        if (!hasEdited.current) setText(queryText)
    }, [searchParams])

    const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>): void => {
        if (overlayRef.current) {
            overlayRef.current.scrollTop = e.currentTarget.scrollTop
            overlayRef.current.scrollLeft = e.currentTarget.scrollLeft
        }
    }

    const numList = [...text.matchAll(/\d+/g)].map(m => +m[0])
    const GCFVal = gcfFromString(text)
    const factorRows = numList.map((term, i) => {
        const key = `${term}-${i}`
        if (term === 0) return { key, term, kind: 'message' as const, message: 'ℤ*' }
        if (!Number.isSafeInteger(term)) {
            return { key, term, kind: 'message' as const, message: 'outside the safe integer range' }
        }
        return { key, term, kind: 'factors' as const, factors: factorsOf(term) }
    })

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
        hasEdited.current = true
        setText(e.currentTarget.value)
    }

    const parts = text.split(/(\d+)/g)
    const linkParams = new URLSearchParams({ n: numList.join('.') })
    const link = `${pathname}?${linkParams.toString()}`

    return (
        <div className="flex flex-row items-start justify-between">
            <Suspense fallback={null}>
                <SearchParamsInitializer searchParams={searchParams} onResolve={initializeText}/>
            </Suspense>
            <div className="bg-[#3b83f68e] w-50 min-h-102 p-2">
                <p className="text-xl font-bold">Terms:</p>
                <p>{numList.join(' ')}ㅤ</p><br/>
                <p className="text-xl font-bold">Terms ÷ GCF ({GCFVal}):</p>
                <p>{numList.map(n => Number.isNaN(n=n/GCFVal) ? '' : n).join(' ')}ㅤ</p><br/>
                <p className="text-xl font-bold">Factors:</p>
                {factorRows.length > 0
                    ? <ul className="wrap-break-word">
                        {factorRows.map(row => (
                            <li key={row.key}>
                                <strong>{row.term}</strong> -&gt; {row.kind === 'factors'
                                    ? row.factors.map((factor, i) => (
                                        <span key={i}>
                                            {i > 0 && ', '}
                                            {factor === GCFVal ? <strong>{factor}</strong> : factor}
                                        </span>
                                    ))
                                    : row.message}
                            </li>
                        ))}
                    </ul>
                    : <p>ㅤ</p>}
                <br/>
            </div>
            <div>
                <div className="bg-[#3b83f68e] p-2 flex flex-col items-center"><p>GCF = {GCFVal}</p></div>
                <div className="relative font-mono text-base leading-normal">
                    <div ref={overlayRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre-wrap wrap-break-word border border-transparent p-2 text-white">
                        {parts.map((text, i) => /\d+/.test(text) ? <span key={i} className="rounded-sm bg-[#3b83f68e]">{text}</span> : text)}
                    </div>
                    <textarea
                        value={text}
                        onChange={handleChange}
                        onScroll={handleScroll}
                        placeholder="1 2 3..."
                        className="w-100 h-75 block resize border border-gray-300 bg-transparent p-2 text-transparent placeholder-gray-400 scrollbar-none focus:outline-none [&::-webkit-scrollbar]:hidden caret-white"
                    />
                </div>
                <div className="bg-[#3b83f68e] p-2 flex flex-col items-center">
                    <p className="text-xl font-bold">Link:</p>
                    <p>henrytong.dev{link}ㅤ</p>
                </div>
            </div>
            <div className="w-50"></div>
        </div>
    )
}