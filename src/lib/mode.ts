import { useEffect, useState } from 'react'

// O tema atual (claro ou escuro), acompanhando a troca feita no botão do cabeçalho.
export function useDark() {
  const get = () => typeof document !== 'undefined' && document.documentElement.getAttribute('data-mode') === 'dark'
  // começa no escuro, o tema padrão do site, e corrige logo depois, para a hidratação não manter cores erradas
  const [dark, setDark] = useState(true)
  useEffect(() => {
    const mo = new MutationObserver(() => setDark(get()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })
    setDark(get())
    return () => mo.disconnect()
  }, [])
  return dark
}
