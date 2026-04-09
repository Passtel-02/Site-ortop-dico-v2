"use client"

import { useEffect, useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Clock, Plus, UserCircle2 } from "lucide-react"

export default function AgendaPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [agendamentos, setAgendamentos] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const searchParams = useSearchParams()
  const isNewFromDashboard = searchParams.get("action") === "new"

  // Form State
  const [pacienteNome, setPacienteNome] = useState("")
  const [formData, setFormData] = useState("")
  const [formHora, setFormHora] = useState("")
  const [formTipo, setFormTipo] = useState("Consulta")

  const carregarAgendamentos = async (selectedDate: Date) => {
    // Formatar de forma absoluta imune a fusos horários da máquina local
    const year = selectedDate.getFullYear()
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
    const day = String(selectedDate.getDate()).padStart(2, '0')
    const dataStr = `${year}-${month}-${day}`
    
    const { data } = await supabase
      .from("appointments")
      .select("*")
      .eq("appointment_date", dataStr)
      .order("appointment_time", { ascending: true })
      
    if (data) setAgendamentos(data)
  }

  useEffect(() => {
    if (date) {
      carregarAgendamentos(date)
      
      // Sincronizar campo de data do formulário com o calendário selecionado
      const y = date.getFullYear()
      const m = String(date.getMonth() + 1).padStart(2, '0')
      const d = String(date.getDate()).padStart(2, '0')
      setFormData(`${y}-${m}-${d}`)
    }
  }, [date])

  useEffect(() => {
    if (isNewFromDashboard) {
      setIsDialogOpen(true)
    }
  }, [isNewFromDashboard])

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from("appointments").insert([{
      patient_name: pacienteNome,
      appointment_date: formData,
      appointment_time: formHora,
      type: formTipo
    }])

    setLoading(false)
    if (!error) {
      setIsDialogOpen(false)
      setPacienteNome("")
      setFormData("")
      setFormHora("")
      
      // Validação de fuso para confirmar se deve recarregar a data focada agora
      if (date) {
         const y = date.getFullYear()
         const m = String(date.getMonth() + 1).padStart(2, '0')
         const d = String(date.getDate()).padStart(2, '0')
         const selectedStr = `${y}-${m}-${d}`
         if (formData === selectedStr) {
            carregarAgendamentos(date)
         }
      }
    } else {
      alert("Erro ao gravar: " + error.message)
      console.error(error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Agenda</h1>
          <p className="text-muted-foreground">Gerencie o fluxo de pacientes diários com facilidade.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Marcar Consulta
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleSalvar}>
              <DialogHeader>
                <DialogTitle>Agendar Horário</DialogTitle>
                <DialogDescription>A consulta entrará no sistema em tempo-real.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                 <div className="space-y-2">
                   <Label>Nome do Paciente</Label>
                   <Input required value={pacienteNome} onChange={e => setPacienteNome(e.target.value)} placeholder="Escreva o nome..." />
                 </div>
                 <div className="space-y-2">
                   <Label>Tipo de Atendimento</Label>
                   <select 
                      required
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
                      value={formTipo} 
                      onChange={e => setFormTipo(e.target.value)}
                    >
                      <option value="Consulta">Consulta</option>
                      <option value="Retorno">Retorno</option>
                      <option value="Exame Específico">Exame Específico</option>
                      <option value="Cirurgia">Cirurgia</option>
                   </select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <Label>Data</Label>
                     <Input required type="date" value={formData} onChange={e => setFormData(e.target.value)} />
                   </div>
                   <div className="space-y-2">
                     <Label>Horário</Label>
                     <Input required type="time" value={formHora} onChange={e => setFormHora(e.target.value)} />
                   </div>
                 </div>
              </div>
              <DialogFooter>
                <Button disabled={loading} type="submit">{loading ? "Salvando..." : "Confirmar Agendamento"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Navegação</CardTitle>
            </CardHeader>
            <CardContent>
               <Calendar 
                 mode="single"
                 selected={date}
                 onSelect={setDate}
                 className="rounded-md border mx-auto"
               />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
           <Card className="h-full border-border bg-card">
              <CardHeader>
                <CardTitle>
                   Horários de {date ? date.toLocaleDateString("pt-BR") : "Hoje"}
                </CardTitle>
                <CardDescription>Fluxo organizado de atendimentos para a data selecionada</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 {agendamentos.length === 0 ? (
                    <div className="mt-8 pt-6 border-dashed text-center">
                       <p className="text-muted-foreground text-sm">Nenhuma consulta encontrada para esta data.</p>
                    </div>
                 ) : (
                    agendamentos.map((agendamento) => (
                       <div key={agendamento.id} className="flex items-center justify-between p-4 rounded-lg bg-surface hover:bg-muted transition-colors border border-border">
                          <div className="flex items-center gap-4">
                            <div className="bg-primary/20 text-primary p-2 rounded-md">
                               <Clock className="h-5 w-5" />
                            </div>
                            <div>
                               <p className="font-semibold">{agendamento.patient_name || "Sem Nome"}</p>
                               <span className="text-sm text-secondary font-medium">{agendamento.type || "Geral"}</span>
                            </div>
                          </div>
                          <div className="text-xl font-bold font-mono">
                             {agendamento.appointment_time}
                          </div>
                       </div>
                    ))
                 )}
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
