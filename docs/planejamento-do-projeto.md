# 🗂️ Project Planning – Interactive Sales Dashboard

## 📌 Visão Geral
**Projeto:** Interactive Sales Dashboard  
**Tipo:** Case Técnico Frontend / Data  
**Duração:** 4 dias corridos  
**Objetivo:** Desenvolver um dashboard interativo consumindo API mockada, com visualizações de dados e uso de IA para extração de features.

---

## 🗓️ Cronograma do Projeto (Gantt Simplificado)

| Fase | Atividade | Duração Estimada | Dependência |
|----|---------|------------------|-------------|
| Kick-off | Leitura e entendimento do desafio | 2h | — |
| Planejamento | Definição de stack e arquitetura | 2h | Kick-off |
| Dados | Criação/ajuste da API mockada | 4h | Planejamento |
| IA / GenAI | Extração de features via LLM | 4h | Dados |
| Frontend | Estrutura HTML + layout base | 6h | Planejamento |
| Visualizações | Implementação dos gráficos | 6h | Frontend + Dados |
| UX | Dark Mode e responsividade | 3h | Frontend |
| Testes | Validação de dados e gráficos | 3h | Visualizações |
| Documentação | README e prints do dashboard | 2h | Testes |
| Entrega | Revisão final e submissão | 1h | Documentação |

**Total estimado:** ~33 horas

---

## ✅ Checklist de Execução

### 🔹 Planejamento
- [x] Leitura completa do desafio
- [x] Análise dos requisitos obrigatórios
- [x] Definição da arquitetura frontend

### 🔹 Dados (Item 1)
- [x] Criação de API mockada
- [x] Estruturação dos dados de pedidos
- [x] Consumo da API no frontend

### 🔹 IA / GenAI (Item 2)
- [x] Seleção de dataset desestruturado
- [x] Criação de prompt para extração de features
- [x] Documentação do antes/depois
- [x] Uso das features extraídas no dashboard

### 🔹 Visualizações (Item 3)
- [x] Implementação de 5 gráficos distintos
- [x] Criação de KPIs principais
- [x] Layout responsivo e vertical

### 🔹 Frontend
- [x] Layout em cards
- [x] Dark Mode com CSS Variables
- [x] Persistência do tema (localStorage)

### 🔹 Documentação
- [x] README detalhado
- [x] Prints do dashboard
- [x] Artefato de planejamento

---

## ⚠️ Análise de Riscos

| Risco | Impacto | Estratégia de Mitigação |
|----|--------|-------------------------|
| API mock indisponível | Alto | Uso de dados simulados locais |
| Campos ausentes nos dados | Médio | Validação e dados derivados |
| Gráficos não renderizam | Médio | Testes no console e fallback |
| Prazo curto | Alto | Priorização dos itens obrigatórios |
| Excesso de complexidade | Médio | Foco em clareza e simplicidade |

---

## 💰 Estimativa de Custos (Simulada)

| Item | Custo Estimado |
|----|----------------|
| Desenvolvimento (33h) | R$ 2.640 (R$ 80/h) |
| Infraestrutura | R$ 0 (MockAPI + GitHub Pages) |
| Uso de IA / LLM | R$ 0 (uso demonstrativo) |
| **Total Estimado** | **R$ 2.640** |

> *Custos apresentados apenas para fins de planejamento.*

---

## 👥 Alocação de Recursos

| Papel | Responsabilidade |
|----|----------------|
| Frontend Developer | UI, gráficos, responsividade |
| Data / Analytics | Agregações, KPIs e insights |
| IA / GenAI | Extração de features |
| Documentação | README e organização do projeto |

> Neste case, todas as funções foram desempenhadas por **uma única pessoa**.

---

## 🔗 Interdependências do Projeto
- As visualizações dependem da API mockada
- Os gráficos analíticos dependem das features extraídas via IA
- A documentação depende do dashboard finalizado
- Os prints dependem do layout responsivo concluído

---

## 📦 Entregáveis Finais
- Dashboard funcional
- API mockada integrada
- Documentação completa
- Artefato de planejamento
- Prints do dashboard (Light e Dark Mode)
