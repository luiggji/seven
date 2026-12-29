import { Wordmark } from '@/components/Wordmark'
// Símbolo + SEVEN sempre juntos (logo completo)
export function Logo({ className = '', h = 26 }: { className?: string; h?: number }) {
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: h * 0.42 }}>
      <img src="assets/seven-symbol.webp" alt="" width={203} height={200} style={{ height: h, width: 'auto' }} draggable={false} />
      <Wordmark className="w-auto text-current" style={{ height: h * 0.56 }} />
    </span>
  )
}
