import { Github, Linkedin } from "lucide-react"
import { Card } from "@/components/ui/card"

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/alanis-quintana",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/AlanisQuintana",
    icon: Github,
    label: "GitHub",
  },
] as const

const ICON_CLASS = "w-5 h-5"
const LINK_CLASS = "text-white hover:text-gray-300 transition-colors"

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t">
      <Card className="rounded-none shadow-none border-0">
        <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 text-sm text-white">
          <p className="mb-2 sm:mb-0 text-center sm:text-left">
            Feito por <span className="font-semibold text-white">Alanis Quintana</span>, 2025
          </p>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
                aria-label={label}
              >
                <Icon className={ICON_CLASS} />
              </a>
            ))}
          </div>
        </div>
      </Card>
    </footer>
  )
}
