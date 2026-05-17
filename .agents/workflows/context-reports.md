---
description: 
---

# Workflow: Relatórios de Contexto para IA

Este workflow define como documentar o progresso do projeto para garantir que futuras sessões de IA tenham o contexto necessário de forma concisa e cronológica.

## 1. Estrutura de Arquivos
- Local: `docs/relatorios/`
- Nomeclatura: `Fase[X]_Context.md` (ex: `Fase1_Context.md`)
- Frequência: Um arquivo por fase do projeto.

## 2. Processo de Escrita
Sempre que uma etapa for concluída ou um desvio de decisão ocorrer, anexe (append) ao final do arquivo da fase atual seguindo o padrão:

```markdown
### Etapa [X]: [Nome]
- **Data:** [YYYY-MM-DD]
- **Ações:** 
  - [Ação principal 1]
  - [Ação principal 2]
- **Decisões Técnicas & Desvios:** 
  - [Mudança X em relação ao plano porque Y]
- **Estado Técnico:** [Branch, dependências novas, hooks de comando]

#### [Opcional] Correção/Evolução posterior:
- **Data:** [YYYY-MM-DD]
- **Motivo/Solução:** [Breve explicação]
```

## 3. Diretrizes de Otimização
- **Densidade:** Evite explicações teóricas. Foque em nomes exatos de arquivos, classes e justificativas de mudança.
- **Histórico:** NUNCA apague entradas antigas. O histórico de "erros e correções" é o contexto mais valioso para a IA.
- **Nomes Exatos:** Use nomes de variáveis e métodos conforme no código.
