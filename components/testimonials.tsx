import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "João Pedro M.",
    text: "Excelente atendimento! A equipe é muito profissional e atenciosa. Recuperei-me de uma lesão no joelho mais rápido do que esperava.",
    rating: 5,
  },
  {
    name: "Maria Clara S.",
    text: "Fiz minha cirurgia de coluna na Ortopédica Pro e não poderia estar mais satisfeita. Tecnologia de ponta e médicos incríveis.",
    rating: 5,
  },
  {
    name: "Ricardo F.",
    text: "Como atleta, preciso de um acompanhamento especializado. A equipe de medicina esportiva é simplesmente a melhor!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos pacientes dizem
          </h2>
          <p className="text-muted-foreground text-lg">
            A satisfação dos nossos pacientes é nossa maior recompensa. 
            Veja o que eles têm a dizer sobre nossa clínica.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-secondary/40 mb-4" />
                <p className="text-card-foreground mb-6 leading-relaxed">
                  {testimonial.text}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-card-foreground">{testimonial.name}</span>
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
