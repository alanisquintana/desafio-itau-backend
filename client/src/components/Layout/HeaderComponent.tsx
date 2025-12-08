import { Card } from "@/components/ui/card"

export default function Header() {
  return (
    <header className="w-full top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
      <Card className="rounded-none shadow-none border-0">
        <div className="header-toolbar flex items-center justify-between px-6 py-3">
          <div className="header-container flex items-center gap-3">
            <div className="header-logo-box flex items-center gap-2">
              <img
                src="/itau-icon.svg"
                alt="Logo Itaú"
                className="header-logo-img w-8 h-8"
              />
              <span
                className="header-title text-lg font-semibold font-mono text-white"
              >
                Desafio
              </span>
            </div>
          </div>

          <nav className="header-menu-box flex items-center gap-6">
            <span className="header-menu-item text-sm font-medium text-white hover:[color:var(--laranja-itau)] cursor-pointer transition-colors">
              Transações
            </span>
          </nav>
        </div>
      </Card>
    </header>
  )
}
