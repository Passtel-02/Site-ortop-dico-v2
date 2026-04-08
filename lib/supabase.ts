import { createClient } from '@supabase/supabase-js'

// Variáveis do antigo config.js transportadas para constante
const supabaseUrl = 'https://zhnlrxmqgzkrckqargbv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpobmxyeG1xZ3prcmNrcWFyZ2J2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0OTkxMTEsImV4cCI6MjA5MTA3NTExMX0.jXDoKGktSg3ut5JxHI5GsHCBJ5vnZiMveB1xz1S5Ry8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
