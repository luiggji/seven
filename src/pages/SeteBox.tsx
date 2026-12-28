import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { EASE } from '@/components/ui/kit'
import { Words } from '@/components/ui/fx'
import { BrowserFrame } from '@/components/visuals'
import { OtherFronts } from '@/components/fronts'

// O 7Box tem site próprio (planos, teste grátis e Stripe). Aqui a página é só a porta de entrada.
const SITE = 'https://www.7bx.com.br'

export function SeteBoxPage() {
  const shot = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: shot, offset: ['start end', 'start 30%'] })
  const rot = useTransform(scrollYProgress, [0, 1], [18, 0]), sc = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  return (
    <div style={{ background: '#0A1022' }}>
      <section aria-labelledby="h-bx" className="relative isolate overflow-hidden pt-[72px] text-white">
        <video className="absolute inset-0 -z-10 size-full object-cover opacity-50" src="assets/7box/hero-blue.mp4" autoPlay muted loop playsInline aria-hidden="true" />
        <span aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg, rgba(10,16,34,.55), rgba(10,16,34,.2) 40%, #0A1022 92%)' }} />
        <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 pb-8 pt-16 text-center md:px-10 md:pt-24">
          <motion.img src="assets/7box-logo.svg" alt="7Box" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="h-9 w-auto md:h-11" />
          <h1 id="h-bx" className="mt-10 text-[clamp(40px,6.2vw,96px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <Words text="Pare de operar no escuro." className="block" delay={0.15} />
            <motion.span className="block text-[#F2B705]" initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}>Opere no claro.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-7 max-w-[54ch] text-[18px] leading-relaxed text-white/75">O software jurídico que reúne operação, financeiro e inteligência da banca num só painel, criado pela Ellen Conrado e pelo Luiggi.</motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.85 }} className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={SITE} target="_blank" rel="noopener" className="group inline-flex h-[54px] items-center gap-2 rounded-full bg-[#F2B705] px-7 text-[16px] font-semibold text-[#0A1022] transition hover:brightness-105 active:scale-[.98]">Conhecer o 7Box<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
            <a href="https://app.7bx.com.br" target="_blank" rel="noopener" className="inline-flex h-[54px] items-center rounded-full border border-white/25 px-7 text-[16px] font-medium transition hover:bg-white/10">Já sou cliente · Entrar</a>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-5 text-[14px] text-white/50">Planos, teste grátis de 15 dias e cadastro no site oficial do 7Box.</motion.p>
          <div className="mt-16 w-full max-w-[1080px] [perspective:1400px]">
            <motion.div ref={shot} style={{ rotateX: rot, scale: sc }} className="origin-bottom">
              <BrowserFrame src="assets/7box/screen-painel-1.webp" alt="Tela real do 7Box: Meu Painel, com meta mensal, alertas e performance" />
            </motion.div>
            <p className="mt-4 text-[12.5px] text-white/40">Tela real do 7Box, com dados de demonstração.</p>
          </div>
        </div>
      </section>
      <div data-mode="dark" className="bg-[#0A1022] text-ink"><OtherFronts current="bx" /></div>
    </div>
  )
}
