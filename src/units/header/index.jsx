// Fixed header, mega menu and mobile menu.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import clsx from 'clsx'
import { Button, Logo, NavLink, RollLabel } from '../../components'
import { lockScroll } from '../../lib/scroll'
import { useMega } from './Mega'
import { MobileMenu } from './MobileMenu'
import { NAV } from './data'
import './header.css'

export function Header() {
  const { pathname, search } = useLocation()
  const logoOnly = pathname === '/free-pack' || pathname === '/starter-pack'
  const nav = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [menu, setMenu] = useState(null) // open mega panel
  const [panelShown, setPanelShown] = useState(false) // stays true while it closes
  const [mobile, setMobile] = useState(false)
  const [still, setStill] = useState(true) // no transitions on first paint / route change
  const mobileRef = useRef(mobile)
  mobileRef.current = mobile

  // intent: wait while the pointer is still travelling fast
  const intent = useRef({ v: 0, x: 0, y: 0, t: 0, open: 0, close: 0 })
  const cancel = () => {
    clearTimeout(intent.current.open)
    clearTimeout(intent.current.close)
  }
  const close = useCallback(() => {
    cancel()
    setMenu(null)
  }, [])
  const aim = (label) => {
    cancel()
    const start = performance.now()
    const attempt = () => {
      const s = intent.current
      const now = performance.now()
      if (now - s.t >= 45 || s.v < 0.35 || now - start >= 150) setMenu(label)
      else s.open = setTimeout(attempt, 45)
    }
    attempt()
  }
  const track = (e) => {
    const s = intent.current
    const now = performance.now()
    const dt = now - s.t
    if (dt > 0 && dt < 200) s.v = 0.5 * s.v + 0.5 * (Math.hypot(e.clientX - s.x, e.clientY - s.y) / dt)
    else s.v = 0
    Object.assign(s, { x: e.clientX, y: e.clientY, t: now })
  }
  const leave = () => {
    cancel()
    intent.current.close = setTimeout(() => setMenu(null), 100)
  }
  useEffect(() => cancel, [])

  // state, hide on scroll, theme of the section under the bar
  useLayoutEffect(() => {
    const root = document.documentElement
    let last = window.scrollY
    let hide = false
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 50)
      if (y <= 120 || y < last || mobileRef.current) hide = false
      else if (y > last) hide = true
      if (y !== last) close()
      last = y
      setHidden(hide)
      root.classList.toggle('header-hidden', hide)
      const mid = (y > 50 ? 16 : 0) + 36
      let next = 'dark'
      for (const el of document.querySelectorAll('main [data-theme]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid && r.width >= window.innerWidth / 2) next = el.dataset.theme
      }
      setTheme(next)
    }
    // body resizes when lazy pages arrive
    const ro = new ResizeObserver(update)
    ro.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', update)
      root.classList.remove('header-hidden')
    }
  }, [pathname, close])

  useLayoutEffect(() => {
    setStill(true)
    let id = requestAnimationFrame(() => (id = requestAnimationFrame(() => setStill(false))))
    return () => cancelAnimationFrame(id)
  }, [pathname])

  useEffect(() => {
    close()
    setMobile(false)
  }, [pathname, search, close])

  useEffect(() => (mobile ? lockScroll() : undefined), [mobile])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => (desktop.matches ? setMobile(false) : close())
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      close()
      setMobile(false)
    }
    desktop.addEventListener('change', onChange)
    window.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', onChange)
      window.removeEventListener('keydown', onKey)
    }
  }, [close])

  const mega = useMega({ menu, navRef: nav, onShown: setPanelShown, onEnter: cancel, onLeave: leave, onClose: close })
  const state = mobile || panelShown ? 'open' : scrolled ? 'scrolled' : 'top'

  return (
    <>
      <div aria-hidden="true" onClick={() => setMobile(false)} className={clsx('fixed inset-0 z-[290] bg-black/60 transition-opacity duration-300 ease-expo-out lg:hidden', mobile ? 'opacity-100' : 'pointer-events-none opacity-0')} />
      {mega.scrim}
      <header
        data-theme={theme}
        data-pad-state={state}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && close()}
        className={clsx('hd fixed inset-x-0 top-0 z-[300]', hidden && !mobile && 'is-hidden', still && 'no-trans')}
      >
        <div className={clsx('hd-bar flex items-center justify-between gap-16', state !== 'top' && 'bg-surface')}>
          <Logo className="shrink-0" />
          <nav ref={nav} aria-label="Main" onPointerMove={track} onPointerEnter={cancel} onPointerLeave={leave} className={clsx('relative hidden h-full justify-center lg:flex', logoOnly && 'invisible')}>
            {NAV.map((item) => (
              <div key={item.label} className="relative h-full">
                <NavLink
                  href={item.href}
                  active={menu === item.label}
                  aria-expanded={item.cols ? menu === item.label : undefined}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  onPointerEnter={(e) => {
                    track(e)
                    aim(item.cols ? item.label : null)
                  }}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && setMenu(item.cols ? item.label : null)}
                  onClick={close}
                  className={clsx(
                    'flex h-full items-center text-mono transition-[scale,color] duration-300 ease-back-out hover:text-foreground',
                    menu === item.label || pathname === item.href || pathname.startsWith(`${item.href}/`) ? 'text-foreground' : 'text-foreground-muted',
                  )}
                >
                  {item.label}
                </NavLink>
                {item.badge && (
                  <span aria-hidden="true" className="pointer-events-none absolute top-24 left-[calc(100%-12px)] -translate-y-full text-accent-2xs whitespace-nowrap text-brand">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </nav>
          <div className={clsx('hidden items-center justify-end gap-20 lg:flex', logoOnly && 'invisible')}>
            <a href="https://candidate.kareergrowth.com/login" className="roll-host text-mono text-foreground-muted transition-[scale,color] duration-300 ease-back-out hover:text-foreground">
              <span className="nav-chip">
                <RollLabel>Login</RollLabel>
              </span>
            </a>
            <Button href="/contact" size="sm">
              Book a demo
            </Button>
          </div>
          <button type="button" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)} className={clsx('relative -mr-6 size-44 shrink-0 lg:hidden', logoOnly && 'invisible')}>
            {[1, -1].map((dir) => (
              <span
                key={dir}
                className={clsx(
                  'absolute left-1/2 h-[1.5px] w-20 -translate-x-1/2 -translate-y-1/2 bg-foreground transition-[rotate] duration-300',
                  mobile ? ['top-1/2', dir > 0 ? 'rotate-45' : '-rotate-45'] : dir > 0 ? 'top-[calc(50%-4px)]' : 'top-[calc(50%+4px)]',
                )}
              />
            ))}
          </button>
        </div>
        {mega.panel}
        <MobileMenu open={mobile} onClose={() => setMobile(false)} />
      </header>
    </>
  )
}
