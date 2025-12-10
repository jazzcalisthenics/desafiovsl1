-- Jazz Calisthenics CRM Database Schema
-- Execute este SQL no SQL Editor do Supabase Dashboard

-- Tabela de Leads (dados de contato)
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  whatsapp VARCHAR(20) NOT NULL,
  lgpd BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Respostas do Quiz
CREATE TABLE IF NOT EXISTS quiz_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  momento VARCHAR(50),
  bloqueio VARCHAR(50),
  energia VARCHAR(50),
  tempo_disponivel VARCHAR(50),
  alimentacao VARCHAR(50),
  qual_dieta VARCHAR(50),
  restricao_alimentar VARCHAR(50),
  outra_restricao TEXT,
  rotina_treino VARCHAR(50),
  calistenia VARCHAR(50),
  calistenia_objetivo TEXT,
  jazz VARCHAR(50),
  motivacao TEXT,
  compromisso VARCHAR(50),
  vip VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhorar performance de consultas
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_responses_lead_id ON quiz_responses(lead_id);
CREATE INDEX IF NOT EXISTS idx_quiz_responses_created_at ON quiz_responses(created_at DESC);

-- Habilitar Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_responses ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança para permitir apenas INSERT via anon key
-- IMPORTANTE: SELECT não é permitido para usuários anônimos para proteger dados pessoais
CREATE POLICY "Allow anonymous inserts on leads" ON leads
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow anonymous inserts on quiz_responses" ON quiz_responses
  FOR INSERT
  WITH CHECK (true);

-- NOTA: Para acessar os dados no painel administrativo, use:
-- 1. O Supabase Dashboard (Table Editor)
-- 2. Um usuário autenticado com role específica
-- 3. Service role key (apenas no backend, NUNCA no frontend)
