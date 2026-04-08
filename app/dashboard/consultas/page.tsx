"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Search, Filter, History } from "lucide-react"

export default function ConsultasPage() {
  const [search, setSearch] = useState("")
  const [history, setHistory] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAgendas = async () => {
      const { data } = await supabase.from("appointments").select("*").order("appointment_date", { ascending: false })
      if (data) setHistory(data)
      setLoading(false)
    }
    loadAgendas()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Histórico de Consultas</h1>
          <p className="text-muted-foreground">Pesquise, filtre e audite atendimentos passados.</p>
        </div>
        
        <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
               <Filter className="h-4 w-4" /> Filtros
            </Button>
            <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
               <History className="h-4 w-4" /> Exportar Planilha
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center justify-between">
            <CardTitle>Todos os Registros</CardTitle>
            <div className="relative w-[300px]">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por paciente ou médico..."
                className="pl-9"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Paciente</TableHead>
                <TableHead>Especialista</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Observações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                 <TableRow>
                   <TableCell colSpan={5} className="h-24 text-center">Carregando histórico do banco...</TableCell>
                 </TableRow>
              ) : history.length === 0 ? (
                 <TableRow>
                   <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">Nenhuma consulta foi registrada ainda no sistema.</TableCell>
                 </TableRow>
              ) : (
                 history.filter(h => (h.patient_name || "").toLowerCase().includes(search.toLowerCase()) || (h.type || "").toLowerCase().includes(search.toLowerCase())).map((row) => (
                   <TableRow key={row.id}>
                     <TableCell className="font-semibold">
                       {row.appointment_date 
                          ? new Date(row.appointment_date + "T00:00:00").toLocaleDateString("pt-BR") // gambiarra timezone
                          : "--"} 
                       {" "} às {row.appointment_time}
                     </TableCell>
                     <TableCell className="font-medium text-primary">{row.patient_name}</TableCell>
                     <TableCell>{row.type}</TableCell>
                     <TableCell>
                       <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                           row.status === "Confirmado" || row.status === "Concluída" ? "bg-green-100 text-green-700" :
                           row.status === "Faltou" ? "bg-orange-100 text-orange-700" :
                           "bg-gray-100 text-gray-700"
                       }`}>
                         {row.status}
                       </span>
                     </TableCell>
                     <TableCell className="text-right text-muted-foreground text-sm">
                       {row.notes || "--"}
                     </TableCell>
                   </TableRow>
                 ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
