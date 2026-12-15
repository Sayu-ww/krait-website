export const LayoutHeader = () => {
  const handleNavLinkClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToNode(id)
  }

  return (
    <>
      <header className="grid-cols-header fixed inset-x-0 top-6 grid max-lg:hidden">
        <div className="bg-surface" />
        <div className="bg-surface flex items-center justify-between rounded-r-lg py-4 pr-8">
          <img src="/logo.svg" alt="Крайт" className="h-12" />

          <nav className="text-primary-2 flex gap-x-6 text-base">
            {HeaderNavLinkList.map((item) => (
              <a key={item.label} href={item.href} onClick={handleNavLinkClick(item.href)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <header className="absolute inset-x-0 -top-6.5 space-y-7.5 lg:hidden">
        <img src="/icons/divider-right.svg" alt="" className="ml-auto w-60" />
        <img src="/logo.svg" alt="Крайт" className="mx-auto h-10" />
      </header>
    </>
  )
}

type NavLinkItem = {
  label: string
  href: string
}

const HeaderNavLinkList: NavLinkItem[] = [
  { label: 'РЛС', href: '#radio-complex' },
  { label: 'ОТМ', href: '#optik-moduel' },
  { label: 'Платформа Антидрон', href: '#antidron' },
  { label: 'Контакты', href: '#contacts' },
]

const scrollToNode = (id: string) => {
  const node = document.querySelector(id)
  node?.scrollIntoView?.({ behavior: 'smooth' })
}
