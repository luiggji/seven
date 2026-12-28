// Magic UI · Highlighter (via MCP @magicuidesign/mcp): traço de marca-texto desenhado à mão (rough-notation)
import { useLayoutEffect, useRef } from 'react'
import type React from 'react'
import { useInView } from 'motion/react'
import { annotate } from 'rough-notation'

type Action = 'highlight' | 'underline' | 'box' | 'circle' | 'strike-through' | 'crossed-off' | 'bracket'
interface Props { children: React.ReactNode; action?: Action; color?: string; strokeWidth?: number; animationDuration?: number; iterations?: number; padding?: number; multiline?: boolean; isView?: boolean; delay?: number }
export function Highlighter({ children, action = 'highlight', color = '#ffd1dc', strokeWidth = 1.5, animationDuration = 600, iterations = 2, padding = 2, multiline = true, isView = false, delay = 0 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const show = !isView || inView
  useLayoutEffect(() => {
    const el = ref.current
    if (!show || !el) return
    const a = annotate(el, { type: action, color, strokeWidth, animationDuration, iterations, padding, multiline })
    const t = setTimeout(() => a.show(), delay)
    const ro = new ResizeObserver(() => { if (a.isShowing()) { a.hide(); a.show() } })
    ro.observe(document.body)
    return () => { clearTimeout(t); a.remove(); ro.disconnect() }
  }, [show, action, color, strokeWidth, animationDuration, iterations, padding, multiline, delay])
  return <span ref={ref} className="relative inline-block bg-transparent">{children}</span>
}
