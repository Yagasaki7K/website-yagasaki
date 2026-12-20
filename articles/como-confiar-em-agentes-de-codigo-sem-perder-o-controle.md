---
title: Como confiar em agentes de código sem perder o controle
excerpt: 'O problema de usar agentes de IA para programar não é gerar código, é confiar no resultado. Neste artigo, separo por assuntos as principais lições do workshop de Lauren Tan: verificação, mapa de funcionalidades, skills, evals, restrições no CI e a ordem certa para escalar.'
image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1106&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
tags: ["IA", "Agentes", "Produtividade"]
date: "2026-12-20"
---

![](https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1106&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)

Usar agentes de IA para programar é fácil. Difícil é confiar no que eles entregam sem precisar revisar cada linha, cada clique e cada decisão. Quando essa confiança não existe, o desenvolvedor vira o gargalo: pede a mudança, testa na mão, encontra o erro, cola o erro de volta no chat e espera a próxima tentativa.

Este artigo reúne, separados por assunto, os principais tópicos e dicas do workshop de **Lauren Tan** sobre como construir confiança em agentes de código, apresentado com Colin Matthews a partir da aula "How Cursor Turned AI Agents Into Better Engineers". A ideia central é simples: confiança não vem de um prompt melhor, vem de um sistema que verifica o trabalho do agente.

## A curva de confiança

Lauren compara o trabalho com agentes à gestão de um time. Um gestor que não confia nos engenheiros entra em microgestão, olhando por cima do ombro de todo mundo. Com agentes acontece o mesmo: sem confiança, você acompanha cada saída, repete instruções e trava em poucos agentes trabalhando ao mesmo tempo.

A saída não é pular direto para dezenas de agentes autônomos. É subir a curva em ordem: primeiro um agente bem verificado, depois processos reutilizáveis, depois restrições fortes no código e só no fim escala e automação de merge. Quem inverte a ordem só multiplica o retrabalho.

**Dica prática:** antes de aumentar a quantidade de agentes, aumente a qualidade da verificação de um agente só.

## Verificação: a habilidade mais importante

O ponto mais forte do workshop é a verificação. Agente confiável não é o que escreve código bonito, é o que consegue **rodar o sistema e provar que a mudança funciona** do jeito que o usuário usa.

Na prática, isso significa dar ao agente acesso a ferramentas reais de verificação:

- Rodar a aplicação e os testes, não só editar arquivos.
- Capturar traces de CPU e snapshots de memória em problemas de performance.
- Controlar o app por protocolos de depuração, como o Chrome DevTools Protocol.
- Usar simuladores, como o de iOS, quando o produto é mobile.
- Registrar evidências do comportamento: logs, screenshots, traces e resultado dos testes.

Sem isso, quem verifica é você. E se você é o verificador manual de todos os agentes, não há paralelismo que resolva.

**Dica prática:** crie uma skill de verificação do seu projeto, um procedimento reproduzível que ensina o agente a subir o produto, executar o fluxo afetado e capturar a evidência de que funcionou.

## Mapa de funcionalidades: ensine onde as coisas estão

Mesmo com acesso ao app, o agente pode se perder. Ele sabe abrir a aplicação, mas não sabe onde fica a tela do bug, qual aba abrir ou qual elemento clicar. Resultado: exploração aleatória e tempo perdido.

A solução apresentada é um **mapa de funcionalidades**: um arquivo que liga o que o usuário vê ao caminho para chegar lá e ao código responsável. Para cada funcionalidade, vale registrar:

- Nome da tela ou recurso, do ponto de vista do usuário.
- URL, passos de navegação e atalhos de teclado.
- Seletores estáveis dos elementos principais.
- Módulo ou pasta do código que implementa aquilo.

Com esse mapa, até um relato de bug fraco, como um screenshot com um ponto de interrogação, vira uma tarefa executável.

**Dica prática:** comece o mapa pelas telas que mais recebem bug e mantenha o arquivo atualizado junto com o código. Mapa desatualizado ensina o agente a errar com confiança.

## Skills: transforme cada falha em processo

Outro tópico central é o uso de **skills**: instruções reutilizáveis, normalmente em markdown, que ensinam o agente a trabalhar do seu jeito. No workshop, Lauren conta que o conjunto de skills dela, o pstack, nasceu observando falhas repetidas dos agentes: chutar a causa sem ler o código, alucinar, pular a busca no repositório e tentar resolver tudo sozinho sem subagentes.

O raciocínio é direto: cada vez que o agente erra do mesmo jeito, aquilo não é só um erro, é um processo que ainda não foi escrito.

**Dicas práticas:**

- Leia as chamadas de ferramenta do agente no começo. É ali que você descobre se ele realmente leu o código ou só chutou.
- Quando uma falha se repetir, escreva uma skill curta para aquele caso.
- Trate a skill como onboarding de um engenheiro forte, mas sem contexto do seu projeto.
- Mantenha as skills versionadas com o código, para evoluírem junto com o produto.

## Evals: teste as skills como você testa código

Skill é prompt, e prompt regride. Por isso o workshop trata **evals** como testes unitários para agentes e skills.

O processo descrito é objetivo:

1. Um agente coordenador escreve uma rubrica do que a skill deveria fazer.
2. Subagentes executam a skill em ambientes isolados, sem saber que estão sendo avaliados.
3. Um agente juiz, de outro modelo, confere as notas para reduzir viés.
4. O ciclo roda em vários modelos e se repete até a skill atingir a nota alvo.

Isso evita o erro clássico de ajustar uma instrução, achar que melhorou e só descobrir semanas depois que o comportamento piorou em outro modelo.

**Dica prática:** toda mudança em skill importante deveria passar por um eval simples antes de virar padrão do time.

## Restrições fortes: regra que o CI cobra

Instrução em arquivo de regras é camada fraca: o agente pode esquecer. A camada forte é a que quebra o build. No workshop, as restrições do projeto dela são cobradas no CI, incluindo padrões banidos, limites de arquitetura e separação rígida entre processos da aplicação.

A lógica é tirar a regra da prosa e colocar na máquina:

- Convenção repetida em review vira regra de lint.
- Erro arquitetural repetido vira checagem no CI.
- Padrão que o agente copia errado vira proibição explícita com falha no build.
- Comentário de review que você escreve toda semana é sinal de uma automação que ainda não existe.

**Dica prática:** na próxima vez que você comentar a mesma coisa num pull request, pergunte como aquilo vira lint, teste ou falha de CI.

## Arquitetura: o caminho mais curto precisa ser o certo

Agentes tendem a copiar os padrões existentes e a pegar o caminho mais rápido. Então a arquitetura precisa fazer o caminho rápido ser também o caminho correto: uma pasta por funcionalidade, convenções claras, fronteiras bem definidas e poucos jeitos diferentes de fazer a mesma coisa.

Isso também explica o alerta sobre projetos criados só no impulso, sem guardrails. Sem restrições, cada tarefa é resolvida do jeito mais conveniente no momento, e a base vira uma arquitetura orgânica, difícil de manter para humanos e para agentes.

**Dica prática:** se o agente sempre escolhe o atalho errado, o problema pode estar no desenho do projeto, não no prompt.

## Escalar por último: nuvem e merge automático

Só depois de verificação, mapa, skills, evals e restrições é que faz sentido escalar. A recomendação é começar local, observando o agente trabalhar, e só depois levar o mesmo processo para agentes em nuvem, que reproduzem bugs, coletam evidências e preparam correções sem ocupar a sua máquina.

O merge automático fica por último, apoiado em pull requests pequenos e atômicos. Mudança pequena é mais fácil de revisar, de reverter e de entender no histórico.

**Dicas práticas:**

- Comece local e observe. Escala sem observação é só gasto de tokens.
- Divida o trabalho em pull requests pequenos.
- Só automatize o merge quando os portões de verificação já forem confiáveis.
- Meça resultado, não volume: quantidade de pull requests não prova qualidade.

## Resumo das dicas

- Confiança se constrói com verificação, não com prompt mais longo.
- Dê ao agente um jeito reproduzível de rodar e provar o comportamento do produto.
- Mantenha um mapa de funcionalidades ligando tela, navegação e código.
- Transforme cada falha repetida em uma skill.
- Teste skills com evals, em ambientes isolados e em mais de um modelo.
- Tire as regras da prosa e coloque no lint, nos testes e no CI.
- Desenhe a arquitetura para o caminho mais curto ser o correto.
- Escale para nuvem e merge automático só depois que o básico estiver confiável.

No fim, a lição do workshop é de engenharia, não de ferramenta: agente bom é consequência de um sistema bem desenhado. Quem constrói verificação, contexto e restrições consegue delegar mais sem perder o controle. Quem pula essas etapas só acelera a produção de retrabalho.

Fonte: workshop de Lauren Tan com Colin Matthews, a partir da aula "How Cursor Turned AI Agents Into Better Engineers". Vídeo: [Lauren Tan workshop XAi Grokbot](https://www.youtube.com/watch?v=ONeM6YDmvqA).
