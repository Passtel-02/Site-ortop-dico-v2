"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Search, Plus, UserCircle2 } from "lucide-react"

export default function PacientesPage() {
  const [clients, setClients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  // Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [novoNome, setNovoNome] = useState("")
  const [novoEmail, setNovoEmail] = useState("")
  const [novoTelefone, setNovoTelefone] = useState("")
  const [novoSexo, setNovoSexo] = useState("")

  const loadClients = async () => {
    setLoading(true)
    const { data } = await supabase.from("clients").select("*").order("criadoEm", { ascending: false })
    if (data) setClients(data)
    setLoading(false)
  }

  useEffect(() => {
    loadClients()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.from("clients").insert([{
      nome: novoNome,
      email: novoEmail,
      telefone: novoTelefone,
      sexo: novoSexo,
      criadoEm: new Date().toISOString()
    }])

    if (!error) {
      setIsDialogOpen(false)
      loadClients() // refresh list
      // Reset form
      setNovoNome("")
      setNovoEmail("")
      setNovoTelefone("")
      setNovoSexo("")
    } else {
      alert("Erro ao cadastrar: " + error.message)
    }
  }

  const filteredClients = clients.filter(c => 
    c.nome?.toLowerCase().includes(search.toLowerCase()) || 
    c.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Pacientes</h1>
          <p className="text-muted-foreground">Gerenciamento completo do seu quadro de pacientes.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Novo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>Cadastrar Paciente</DialogTitle>
                <DialogDescription>
                  Adicione um novo paciente à base de dados administrativa.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nome completo</Label>
                  <Input id="name" required value={novoNome} onChange={e => setNovoNome(e.target.value)} placeholder="Ex: Maria Antonieta" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" value={novoEmail} onChange={e => setNovoEmail(e.target.value)} placeholder="Ex: maria@email.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input id="phone" value={novoTelefone} onChange={e => setNovoTelefone(e.target.value)} placeholder="(11) 99999-9999" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sex">Sexo</Label>
                    <select 
                      id="sex" 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={novoSexo} 
                      onChange={e => setNovoSexo(e.target.value)}
                    >
                      <option value="">Indefinido</option>
                      <option value="Feminino">Feminino</option>
                      <option value="Masculino">Masculino</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Salvar cadastro</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b">
          <div className="flex items-center justify-between">
            <CardTitle>Listagem</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por nome ou e-mail..."
                className="pl-8"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">Paciente</TableHead>
                  <TableHead>Telefone</TableHead>
                  <TableHead>Sexo</TableHead>
                  <TableHead className="text-right">Registro</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">Carregando pacientes...</TableCell>
                  </TableRow>
                ) : filteredClients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">Nenhum paciente encontrado.</TableCell>
                  </TableRow>
                ) : (
                  filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <UserCircle2 className="h-8 w-8 text-muted-foreground" />
                          <div>
                            <p>{client.nome || "Anônimo"}</p>
                            <p className="text-xs text-muted-foreground">{client.email || "Sem e-mail"}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{client.telefone || "--"}</TableCell>
                      <TableCell>{client.sexo || "Não informado"}</TableCell>
                      <TableCell className="text-right">
                        {new Date(client.criadoEm).toLocaleDateString("pt-BR")}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
