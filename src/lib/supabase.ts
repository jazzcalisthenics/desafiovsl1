import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  console.warn('Supabase not configured - data will only be saved locally')
}

export const supabase: SupabaseClient | null = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null

export interface Lead {
  id?: string
  nome: string
  email: string
  whatsapp: string
  lgpd: boolean
  created_at?: string
}

export interface QuizResponse {
  id?: string
  lead_id: string
  momento: string
  bloqueio: string
  energia: string
  tempo_disponivel: string
  alimentacao: string
  qual_dieta: string
  restricao_alimentar: string
  outra_restricao: string
  rotina_treino: string
  calistenia: string
  calistenia_objetivo: string
  jazz: string
  motivacao: string
  compromisso: string
  vip: string
  created_at?: string
}

export async function createLead(lead: Omit<Lead, 'id' | 'created_at'>): Promise<Lead | null> {
  if (!supabase) {
    console.warn('Supabase not configured, skipping lead creation')
    return null
  }

  const { data, error } = await supabase
    .from('leads')
    .insert([lead])
    .select()
    .single()

  if (error) {
    console.error('Error creating lead:', error)
    return null
  }

  return data
}

export async function createQuizResponse(response: Omit<QuizResponse, 'id' | 'created_at'>): Promise<QuizResponse | null> {
  if (!supabase) {
    console.warn('Supabase not configured, skipping quiz response creation')
    return null
  }

  const { data, error } = await supabase
    .from('quiz_responses')
    .insert([response])
    .select()
    .single()

  if (error) {
    console.error('Error creating quiz response:', error)
    return null
  }

  return data
}

export async function saveLeadWithQuizResponse(
  leadData: Omit<Lead, 'id' | 'created_at'>,
  quizData: Omit<QuizResponse, 'id' | 'lead_id' | 'created_at'>
): Promise<{ lead: Lead | null; quizResponse: QuizResponse | null }> {
  if (!supabase) {
    console.warn('Supabase not configured, data will only be saved locally')
    return { lead: null, quizResponse: null }
  }

  const lead = await createLead(leadData)
  
  if (!lead || !lead.id) {
    return { lead: null, quizResponse: null }
  }

  const quizResponse = await createQuizResponse({
    ...quizData,
    lead_id: lead.id
  })

  return { lead, quizResponse }
}
