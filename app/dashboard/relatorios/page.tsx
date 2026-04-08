"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, BarChart3, TrendingUp, Users } from "lucide-react"

export default function RelatoriosPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ total: 0, fem: 0, masc: 0, ultimos30: 0 })
  const [monthData, setMonthData] = useState<{name: string, value: number}[]>([])

  useEffect(() => {
    const loadData = async () => {
      const { data } = await supabase.from("clients").select("*")
      if (data) {
        const now = new Date()
        const trintaDiasAtras = new Date()
        trintaDiasAtras.setDate(now.getDate() - 30)

        // Basic stats
        const f = data.filter(d => d.sexo === "Feminino").length
        const m = data.filter(d => d.sexo === "Masculino").length
        const novos = data.filter(d => d.criadoEm && new Date(d.criadoEm) >= trintaDiasAtras).length
        
        setStats({ total: data.length, fem: f, masc: m, ultimos30: novos })

        // Chart data (últimos 6 meses manual)
        const counts = Array(6).fill(0)
        const mNames = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"]
        const labels: string[] = []
        
        for (let i = 5; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
          labels.push(mNames[d.getMonth()])
          counts[5-i] = data.filter(c => {
             if(!c.criadoEm) return false
             const cd = new Date(c.criadoEm)
             return cd.getMonth() === d.getMonth() && cd.getFullYear() === d.getFullYear()
          }).length
        }

        const mapData = labels.map((l, i) => ({ name: l, value: counts[i] }))
        setMonthData(mapData)
      }
      setLoading(false)
    }
    loadData()
  }, [])

  if (loading) return <div>Carregando relatório cruzado...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Relatórios Analíticos</h1>
        <p className="text-muted-foreground">Visão aprofundada dos dados e demografia dos pacientes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cadastros (Total)</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Últimos 30 Dias</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.ultimos30}</div>
            <p className="text-xs text-muted-foreground">Pacientes recentes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Demografia Feminina</CardTitle>
            <Activity className="h-4 w-4 text-teal-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.fem}</div>
            <p className="text-xs text-muted-foreground">{stats.total > 0 ? Math.round((stats.fem / stats.total)*100) : 0}% da base</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Demografia Masculina</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.masc}</div>
            <p className="text-xs text-muted-foreground">{stats.total > 0 ? Math.round((stats.masc / stats.total)*100) : 0}% da base</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Crescimento Semestral</CardTitle>
            <CardDescription>Volume de pacientes criados por mês</CardDescription>
          </CardHeader>
          <CardContent className="flex items-end gap-2 h-64 pt-4">
            {monthData.map((d, idx) => {
              const max = Math.max(...monthData.map(md => md.value), 1) // Prevent division by zero
              const hPercent = (d.value / max) * 100
              return (
                <div key={idx} className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
                  <div title={String(d.value)} className="w-full bg-primary/80 rounded-t-md hover:bg-primary transition-colors" style={{ height: `${Math.max(hPercent, 1)}%` }} />
                  <span className="text-xs text-muted-foreground">{d.name}</span>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Status da Operação</CardTitle>
            <CardDescription>Qualidade e completude da base</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex justify-between items-center text-sm">
                <span>Taxa de Preenchimento (Telefones)</span>
                <span className="font-bold">Calculando...</span>
             </div>
             <div className="w-full bg-secondary/30 h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[85%]" />
             </div>
             
             <div className="flex justify-between items-center text-sm pt-4">
                <span>Taxa de Preenchimento (E-mail)</span>
                <span className="font-bold">Calculando...</span>
             </div>
             <div className="w-full bg-secondary/30 h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[60%]" />
             </div>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}
