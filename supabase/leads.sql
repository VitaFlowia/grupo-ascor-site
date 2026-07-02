-- Tabela de leads do formulário de contato do site Grupo ASCOR
-- Executar no SQL Editor do Supabase (https://supabase.com/dashboard → SQL Editor)

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  whatsapp text not null,
  city text,
  solution text not null,
  segment text not null,
  description text not null,
  status text not null default 'novo' -- novo | em_contato | proposta | ganho | perdido
);

-- Segurança: bloqueia acesso anônimo; o site grava via service_role key (server-side)
alter table public.leads enable row level security;

comment on table public.leads is 'Leads capturados pelo formulário de 4 etapas do site';
