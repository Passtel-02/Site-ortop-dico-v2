import { Card, CardContent } from "@/components/ui/card"

const team = [
  {
    name: "Dr. Carlos Silva",
    specialty: "Ortopedia Geral",
    crm: "CRM 12345",
  },
  {
    name: "Dra. Ana Santos",
    specialty: "Medicina Esportiva",
    crm: "CRM 23456",
  },
  {
    name: "Dr. Roberto Lima",
    specialty: "Cirurgia de Coluna",
    crm: "CRM 34567",
  },
  {
    name: "Dra. Mariana Costa",
    specialty: "Ortopedia Pediátrica",
    crm: "CRM 45678",
  },
]

export function Team() {
  return (
    <section id="equipe" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossa Equipe Médica
          </h2>
          <p className="text-muted-foreground text-lg">
            Profissionais altamente qualificados e comprometidos com a excelência 
            no cuidado da sua saúde ortopédica.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card key={index} className="text-center border-border bg-card">
              <CardContent className="pt-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-lg text-card-foreground">{member.name}</h3>
                <p className="text-secondary font-medium text-sm">{member.specialty}</p>
                <p className="text-muted-foreground text-sm mt-1">{member.crm}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
