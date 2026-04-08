import { CheckCircle } from "lucide-react"

const specialties = [
  "Coluna Vertebral",
  "Joelho",
  "Quadril",
  "Ombro e Cotovelo",
  "Mão e Punho",
  "Pé e Tornozelo",
  "Ortopedia Pediátrica",
  "Oncologia Ortopédica",
]

export function Specialties() {
  return (
    <section id="especialidades" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Especialidades que fazem a diferença
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Nossa equipe é composta por especialistas em diversas áreas da ortopedia, 
              garantindo um atendimento completo e especializado para cada região do corpo.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Cada especialidade conta com profissionais dedicados e equipamentos específicos 
              para oferecer o melhor diagnóstico e tratamento disponível.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {specialties.map((specialty, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-secondary/50 transition-colors"
              >
                <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                <span className="font-medium text-card-foreground">{specialty}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
