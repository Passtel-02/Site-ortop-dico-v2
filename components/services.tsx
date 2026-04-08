import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Bone, HeartPulse, Stethoscope, Syringe, Zap } from "lucide-react"

const services = [
  {
    icon: Bone,
    title: "Traumatologia",
    description: "Tratamento de fraturas, luxações e lesões traumáticas com técnicas avançadas e minimamente invasivas.",
  },
  {
    icon: Activity,
    title: "Medicina Esportiva",
    description: "Cuidado especializado para atletas profissionais e amadores, prevenção e tratamento de lesões esportivas.",
  },
  {
    icon: Stethoscope,
    title: "Ortopedia Geral",
    description: "Diagnóstico e tratamento de doenças do sistema musculoesquelético com abordagem personalizada.",
  },
  {
    icon: Syringe,
    title: "Infiltrações",
    description: "Procedimentos minimamente invasivos para alívio da dor e inflamação em articulações.",
  },
  {
    icon: HeartPulse,
    title: "Reabilitação",
    description: "Programas de fisioterapia e reabilitação para recuperação completa da mobilidade.",
  },
  {
    icon: Zap,
    title: "Cirurgia Ortopédica",
    description: "Procedimentos cirúrgicos de alta complexidade com tecnologia de última geração.",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-muted-foreground text-lg">
            Oferecemos uma ampla gama de serviços ortopédicos para cuidar da sua saúde 
            musculoesquelética com excelência e dedicação.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors">
                  <service.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
