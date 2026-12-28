import { WORDMARK } from '@/data/wordmark'
// SEVEN no desenho exato do logo (vetorizado do arquivo da marca)
export function Wordmark({ className = '', title = 'Seven' }: { className?: string; title?: string }) {
  return (
    <svg viewBox="-1 -1 457 94" className={className} role="img" aria-label={title} fill="currentColor">
      {WORDMARK.map((d, i) => <path key={i} d={d} />)}
    </svg>
  )
}
