import Link from "next/link"
import { Logo } from "./logo"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Cuidando da sua saúde óssea e articular com excelência e dedicação há mais de 15 anos.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link href="#servicos" className="hover:text-primary-foreground transition-colors">Serviços</Link></li>
              <li><Link href="#especialidades" className="hover:text-primary-foreground transition-colors">Especialidades</Link></li>
              <li><Link href="#equipe" className="hover:text-primary-foreground transition-colors">Equipe</Link></li>
              <li><Link href="#contato" className="hover:text-primary-foreground transition-colors">Contato</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Especialidades</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Coluna Vertebral</li>
              <li>Joelho</li>
              <li>Quadril</li>
              <li>Ombro e Cotovelo</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Av. Paulista, 1000</li>
              <li>São Paulo - SP</li>
              <li>(11) 99999-9999</li>
              <li>contato@ortopedicapro.com.br</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Ortopédica Pro. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
