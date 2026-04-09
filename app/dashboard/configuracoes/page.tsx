"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { UserIcon, ShieldCheck, Mail, Bell, Lock, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export default function ConfiguracoesPage() {
  const [adminEmail, setAdminEmail] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evitar erro de hidratação
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setAdminEmail(user.email || "")
      }
      setLoading(false)
    }
    fetchUser()
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Configurações do Sistema</h1>
        <p className="text-muted-foreground">Gerencie suas credenciais e preferências de operação.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
           <Card>
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <UserIcon className="h-5 w-5" />
                 Perfil da Conta
               </CardTitle>
               <CardDescription>Sua credencial Supabase Oficial</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>E-mail de Acesso (Login)</Label>
                  <div className="flex relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input disabled value={loading ? "Carregando..." : adminEmail} className="pl-9 bg-muted/50 font-medium" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Nível de Permissão</Label>
                  <div className="flex relative">
                    <ShieldCheck className="absolute left-3 top-2.5 h-4 w-4 text-green-600" />
                    <Input disabled value="Administrador Global" className="pl-9 bg-muted/50 text-green-600 font-semibold border-green-600/30" />
                  </div>
                </div>
             </CardContent>
             <CardFooter>
                 <Button variant="outline" className="w-full gap-2">
                    <Lock className="h-4 w-4" />
                    Atualizar Senha
                 </Button>
             </CardFooter>
           </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <Card>
             <CardHeader>
               <CardTitle>Preferências da Aplicação</CardTitle>
               <CardDescription>Personalize o comportamento diário do sistema.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Notificações Sonoras</Label>
                    <p className="text-sm text-muted-foreground">Emite um aviso ao cadastrar um novo paciente.</p>
                  </div>
                  <Switch checked={true} />
                </div>
                <div className="flex items-center justify-between border-t pt-6">
                  <div className="flex items-center gap-3 space-y-0.5">
                    <div className="p-2 rounded-md bg-muted">
                      {mounted && (theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />)}
                      {!mounted && <div className="h-4 w-4" />} {/* Placeholder para evitar pulo de layout */}
                    </div>
                    <div>
                      <Label className="text-base cursor-pointer" htmlFor="dark-mode">Modo Escuro</Label>
                      <p className="text-sm text-muted-foreground">Alternar entre os temas claro e escuro da interface.</p>
                    </div>
                  </div>
                  <Switch 
                    id="dark-mode"
                    checked={mounted && theme === "dark"} 
                    onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                  />
                </div>
                <div className="flex items-center justify-between border-t pt-6">
                  <div className="space-y-0.5">
                    <Label className="text-base">E-mails Diários</Label>
                    <p className="text-sm text-muted-foreground">Receba relatórios fechados de consultas toda noite.</p>
                  </div>
                  <Switch checked={false} />
                </div>
             </CardContent>
             <CardFooter className="border-t pt-6">
               <Button className="ml-auto">Salvar Alterações</Button>
             </CardFooter>
           </Card>
        </div>
      </div>
    </div>
  )
}
