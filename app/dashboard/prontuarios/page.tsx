"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { FileText, Save, Download, Paperclip, UserCircle2 } from "lucide-react"

export default function ProntuariosPage() {
  const [selectedPatient, setSelectedPatient] = useState(false)

  return (
    <div className="space-y-6 max-h-screen">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Prontuário Médico Eletrônico</h1>
        <p className="text-muted-foreground">Registre evoluções, anexe laudos e acompanhe o histórico clínico de forma segura.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Col: Search & List */}
        <div className="lg:col-span-1 space-y-4">
           <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-3 border-b">
                 <CardTitle className="text-lg">Buscar Paciente</CardTitle>
                 <Input placeholder="Digite nome ou CPF..." />
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-0">
                 {/* Mock List */}
                 <div 
                   onClick={() => setSelectedPatient(true)}
                   className={`p-4 border-b hover:bg-muted cursor-pointer transition-colors ${selectedPatient ? "bg-muted border-l-4 border-l-primary" : ""}`}
                 >
                    <p className="font-semibold text-primary">Maria Antonieta</p>
                    <p className="text-xs text-muted-foreground">CPF: 123.456.789-00</p>
                 </div>
                 <div className="p-4 border-b hover:bg-muted cursor-pointer transition-colors">
                    <p className="font-medium">João Pedro Silva</p>
                    <p className="text-xs text-muted-foreground">CPF: 987.654.321-11</p>
                 </div>
              </CardContent>
           </Card>
        </div>

        {/* Right Col: Record details */}
        <div className="lg:col-span-3">
           {!selectedPatient ? (
              <div className="h-[600px] border border-dashed rounded-xl flex flex-col items-center justify-center text-muted-foreground">
                 <FileText className="h-16 w-16 mb-4 opacity-50" />
                 <p className="text-lg font-medium">Nenhum prontuário selecionado</p>
                 <p className="text-sm">Busque um paciente no menu lateral para visualizar ou editar.</p>
              </div>
           ) : (
              <div className="space-y-4">
                 {/* Header Patient Info */}
                 <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-4 flex items-center justify-between">
                       <div className="flex items-center gap-4">
                         <UserCircle2 className="h-12 w-12 text-primary" />
                         <div>
                            <h2 className="text-xl font-bold text-foreground">Maria Antonieta</h2>
                            <p className="text-sm text-muted-foreground">34 Anos • O- • Alérgica a Dipirona</p>
                         </div>
                       </div>
                       <Button variant="outline" className="gap-2">
                          <Download className="h-4 w-4" /> Exportar PDF
                       </Button>
                    </CardContent>
                 </Card>

                 {/* New Log Registration */}
                 <Card>
                    <CardHeader>
                       <CardTitle>Nova Evolução Clínica</CardTitle>
                       <CardDescription>Hoje, 07 de Abril de 2026</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="space-y-2">
                          <Label>Descrição do Atendimento</Label>
                          <Textarea 
                            placeholder="Paciente relata dor persistente na lombar. Prescrito repouso e anti-inflamatório." 
                            className="min-h-[120px] resize-none"
                          />
                       </div>
                       <div className="flex gap-4">
                          <Button variant="secondary" className="gap-2">
                             <Paperclip className="h-4 w-4" />
                             Anexar Raio-X / Laudos
                          </Button>
                       </div>
                    </CardContent>
                    <CardFooter className="justify-end border-t pt-4">
                       <Button className="gap-2 bg-green-600 hover:bg-green-700">
                          <Save className="h-4 w-4" />
                          Salvar no Prontuário
                       </Button>
                    </CardFooter>
                 </Card>
              </div>
           )}
        </div>
      </div>
    </div>
  )
}
