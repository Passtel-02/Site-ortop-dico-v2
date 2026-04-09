"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, FileText, Users, ArrowRight, TrendingUp } from "lucide-react"
export default function DashboardPage() {
  const router = useRouter()
  const [clients, setClients] = useState<any[]>([])
  const [appointments, setAppointments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initData = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push("/login")
        return
      }

      const { data: clientData } = await supabase.from("clients").select("*").order("criadoEm", { ascending: false })
      if (clientData) setClients(clientData)

      // Fetch appointments that are for today or tomorrow
      const todayStr = new Date().toISOString().split("T")[0]
      const { data: appData } = await supabase.from("appointments").select("*").gte("appointment_date", todayStr).order("appointment_date", { ascending: true }).order("appointment_time", { ascending: true }).limit(5)
      
      if (appData) setAppointments(appData)

      setLoading(false)
    }
    initData()
  }, [])

  const currentDate = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // KPIs
  const total = clients.length
  const femCount = clients.filter(c => c.sexo === "Feminino").length
  const mascCount = clients.filter(c => c.sexo === "Masculino").length
  
  const now = new Date()
  const thisMonthCount = clients.filter(c => {
    if (!c.criadoEm) return false
    const d = new Date(c.criadoEm)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).length

  if (loading) return null // ou algum spinner de carregamento

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground capitalize">{currentDate}</p>
        </div>
        <Button 
          className="gap-2 w-full sm:w-auto"
          onClick={() => router.push("/dashboard/agenda?action=new")}
        >
          <Calendar className="h-4 w-4" />
          Nova Consulta
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total de Clientes"
          value={total}
          description="Total cadastrado"
          icon={Users}
        />
        <StatCard
          title="Novos este Mês"
          value={thisMonthCount}
          description="No mês atual"
          icon={Calendar}
          trend={{ value: 0, isPositive: true }}
        />
        <StatCard
          title="Femininos"
          value={femCount}
          description="Pacientes mulheres"
          icon={FileText}
        />
        <StatCard
          title="Masculinos"
          value={mascCount}
          description="Pacientes homens"
          icon={TrendingUp}
        />
      </div>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-card-foreground">Agenda de Hoje</CardTitle>
              <CardDescription>Pacientes agendados para hoje</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              Ver todos <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clients.slice(0, 5).map((patient, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {patient.nome ? patient.nome.split(" ").map((n:any) => n[0]).join("").substring(0, 2) : "?"}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{patient.nome || "Sem Nome"}</p>
                      <p className="text-sm text-muted-foreground">{patient.sexo || "Não informado"}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-card-foreground">{patient.telefone || "--"}</p>
                    <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                      Cadastrado
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-card-foreground">Próximas Consultas</CardTitle>
              <CardDescription>Consultas agendadas para os próximos dias</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              Ver agenda <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.length === 0 ? (
                 <div className="text-center p-4 text-sm text-muted-foreground">Nenhuma consulta agendada para os próximos dias.</div>
              ) : (
                appointments.map((apt, index) => (
                  <div key={apt.id || index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-none mb-1">{apt.patient_name}</p>
                      <p className="text-xs text-muted-foreground">{apt.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{apt.appointment_time}</p>
                      <p className="text-xs text-muted-foreground">{apt.appointment_date}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-card-foreground">Desempenho da semana</p>
                  <p className="text-sm text-muted-foreground">
                    Você atendeu 45 pacientes esta semana, 15% a mais que a semana anterior.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
