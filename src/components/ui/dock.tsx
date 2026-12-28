// Magic UI · Dock (via MCP @magicuidesign/mcp)
import React, { useRef } from 'react'
import { motion, MotionValue, useMotionValue, useSpring, useTransform } from 'motion/react'
import { cn } from '@/components/ui/lib'

export interface DockProps { className?: string; style?: React.CSSProperties; iconSize?: number; iconMagnification?: number; disableMagnification?: boolean; iconDistance?: number; children: React.ReactNode }
export const Dock = React.forwardRef<HTMLDivElement, DockProps>(({ className, style, children, iconSize = 40, iconMagnification = 60, disableMagnification = false, iconDistance = 140, ...props }, ref) => {
  const mouseX = useMotionValue(Infinity)
  return (
    <motion.div ref={ref} style={style} onMouseMove={e => mouseX.set(e.clientX)} onMouseLeave={() => mouseX.set(Infinity)} {...props}
      className={cn('mx-auto flex h-[62px] w-max items-end gap-2 rounded-2xl border p-2 backdrop-blur-md', className)}>
      {React.Children.map(children, child => React.isValidElement<DockIconProps>(child) && child.type === DockIcon
        ? React.cloneElement(child, { ...child.props, mouseX, size: iconSize, magnification: iconMagnification, disableMagnification, distance: iconDistance }) : child)}
    </motion.div>
  )
})
Dock.displayName = 'Dock'

export interface DockIconProps { size?: number; magnification?: number; disableMagnification?: boolean; distance?: number; mouseX?: MotionValue<number>; className?: string; children?: React.ReactNode; label: string; onClick?: () => void; href?: string; badge?: number }
export const DockIcon = ({ size = 40, magnification = 60, disableMagnification, distance = 140, mouseX, className, children, label, onClick, href, badge }: DockIconProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const fallback = useMotionValue(Infinity)
  const dist = useTransform(mouseX ?? fallback, (v: number) => { const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }; return v - b.x - b.width / 2 })
  const s = useSpring(useTransform(dist, [-distance, 0, distance], [size, disableMagnification ? size : magnification, size]), { mass: 0.1, stiffness: 150, damping: 12 })
  const Tag = (href ? 'a' : 'button') as 'a'
  return (
    <motion.div ref={ref} style={{ width: s, height: s }} className="group/dock relative flex aspect-square items-center justify-center">
      <Tag href={href} onClick={onClick} aria-label={label} {...(href ? {} : { type: 'button' as never })}
        className={cn('flex size-full items-center justify-center overflow-hidden rounded-full transition-colors', className)}>{children}</Tag>
      {!!badge && <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-acc font-mono text-[10px] font-medium text-onacc">{badge}</span>}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-card px-2 py-1 text-[12px] font-medium text-ink opacity-0 transition-opacity group-hover/dock:opacity-100">{label}</span>
    </motion.div>
  )
}
