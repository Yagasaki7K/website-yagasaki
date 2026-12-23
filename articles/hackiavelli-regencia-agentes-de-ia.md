---
title: "Hackiavelli: regência para produzir software com agentes de IA"
excerpt: 'Eu li o Hackiavelli como um manual de produção: quando executar código fica barato, o trabalho difícil passa a ser decidir, delimitar, verificar e aceitar com evidência. Domínio poupa Síntese, e engenharia de contexto vira instrumento de regência.'
image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop"
tags: ["IA", "Agentes", "Engenharia de Software"]
date: "2026-12-23T02:53:29-03:00"
---

![Código em uma tela escura, foto do Unsplash](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop)

Eu costumo olhar para agentes de IA pelo lado prático: o que eles executam, onde erram e quanto retrabalho geram. O [Hackiavelli](https://github.com/Yagasaki7K/hackiavelli), de Yagasaki7K, me chamou atenção porque muda o ângulo. Ele não trata o agente como um programador mágico nem como uma ameaça ao desenvolvedor. Trata o agente como uma nova capacidade de produção dentro de um sistema que continua precisando de direção.

A pergunta central não é como convencer um modelo a escrever código. É como governar uma produção em que executar ficou barato, rápido e paralelo, mas decidir o que vale executar continua sendo responsabilidade humana.

## Algoritmo Avançado, sem mistério

O texto chama o artefato de **Algoritmo Avançado**, ou AA. Eu gosto do nome porque ele descreve o comportamento sem prometer consciência, intenção ou entendimento. Um AA é um modelo que aprendeu padrões a partir de dados e roda dentro de software comum, amostrando respostas a partir de probabilidades. A mesma entrada pode gerar saídas diferentes.

Isso muda a relação de confiança que eu tenho com um algoritmo tradicional. Num programa comum, as regras foram escritas e podem ser lidas. Num AA, parte do comportamento não está escrita em lugar nenhum que eu consiga auditar linha a linha. Se falta determinação dentro do modelo, essa determinação precisa vir de fora: especificação, contexto, restrições, testes, gates e evidência.

Para mim, essa é a virada. O agente não elimina engenharia. Ele desloca a engenharia para o entorno dele.

## Domínio poupa Síntese

A tese que mais ficou na minha cabeça foi simples: **Domínio poupa Síntese**.

Síntese é o que o modelo faz quando combina informações, infere relações, preenche lacunas e monta uma estrutura nova. Isso não é defeito. É justamente a capacidade que torna o agente útil. O problema aparece quando eu gasto essa capacidade para compensar o que o meu sistema poderia ter determinado antes.

Se o agente precisa descobrir qual documento vale, qual versão da regra está em vigor, qual é o estado atual do requisito e o que uma instrução incompleta provavelmente quis dizer, ele já consumiu contexto e atenção reconstruindo o problema. Sobra menos para resolver o problema.

Eu vejo isso no dia a dia. Quando entrego uma tarefa solta, o agente preenche os buracos com suposições plausíveis. Algumas acertam. Outras viram retrabalho. Quando entrego objetivo, domínio, restrições, critério de sucesso, critério de falha e evidência esperada, o espaço de invenção diminui e a saída fica muito mais aproveitável.

Domínio, aqui, tem dois sentidos ao mesmo tempo: conhecer o domínio do problema e ter comando sobre ele. Quanto mais eu determino antes, menos o modelo precisa sintetizar por conta própria.

## Autoridade, intenção, restrições e evidência

O caminho que o Hackiavelli desenha começa antes da tarefa. Existe uma autoridade que declara uma intenção. A intenção define um objetivo, o objetivo expõe um problema, o problema exige um domínio e o domínio impõe restrições. Dessas restrições nascem os critérios de sucesso e de falha. Só depois vem a tarefa, a execução e o resultado.

Eu acho esse desenho útil porque ele expõe um erro comum: mandar só a tarefa para o agente e esperar que ele adivinhe a legitimidade dela. Tarefa sem intenção vira chute bem formatado. Tarefa sem restrição vira liberdade demais. Tarefa sem evidência vira opinião sobre estar pronto.

No meu fluxo, eu tento deixar explícito quem pode decidir o quê, o que o agente pode alterar, o que ele não pode tocar, quando deve parar e que prova eu aceito como conclusão. Build passando, teste rodando, tela conferida, dado lido de volta. Sem evidência, eu não considero entregue.

## Regência não é gerência de tarefas

A palavra que organiza o manual é **Regência**. Eu entendo regência como a disciplina humana de dirigir a produção quando grande parte da execução pode ser delegada.

O regente não é só quem distribui tarefas. Também não é necessariamente a pessoa mais experiente em código. É quem mantém correspondência entre intenção, domínio, decisão, execução e verificação. É quem decide o que não pode ficar indeterminado.

Isso inclui definir o problema certo, dizer qual fonte tem autoridade, separar decisão delegável de decisão humana, autorizar operações, estabelecer limites, definir resultado aceitável e saber em que condição o trabalho volta para uma pessoa.

Quando eu trabalho assim, automação deixa de ser uma caixa-preta e vira capacidade governável. O agente executa mais. Eu continuo responsável pelo rumo.

## Engenharia de contexto como instrumento

Eu já tratava engenharia de contexto como uma prática importante: selecionar o que entra na janela, resumir o que importa, recuperar documento certo e evitar ruído. O Hackiavelli coloca essa prática no lugar certo para mim. Ela é instrumento, não definição.

Engenharia de contexto cuida do mecanismo. Regência cuida da autoridade por trás do mecanismo. Não basta montar um prompt bonito se ninguém decidiu qual regra vale, qual fonte está atualizada, o que o agente pode mudar e quem aceita o resultado.

O mesmo vale para o **harness**, o entorno que envolve o modelo: ferramentas, linters, testes estruturais, sensores, scripts, permissões e gates. Agente é modelo mais harness. Quando uma orientação pode virar mecanismo, eu prefiro mecanismo. Regra que vira teste não depende de o modelo lembrar dela no meio de uma conversa longa.

A divisão que eu uso é direta: decisão formalizável vai para o sistema. Interpretação, descoberta e criação ficam com o agente. Aceitação final fica comigo.

## Verificação não é validação

Outra distinção que eu faço questão de manter é entre **verificação** e **validação**.

Verificação pergunta se eu construí a coisa do jeito certo, contra a especificação. Teste, typecheck, build, lint e conferência de contrato entram aqui.

Validação pergunta se eu construí a coisa certa, contra a intenção. A tela resolve o problema? O fluxo faz sentido para quem usa? O resultado respeita a decisão original ou só cumpriu a letra da tarefa?

Agente bom em verificação ainda pode entregar a coisa errada com todos os testes verdes. Por isso o ciclo fecha na autoridade que declarou a intenção. Só quem pediu com contexto pode aceitar o que foi feito daquilo.

## O gargalo muda de lugar

Quando produzir código fica barato, produzir alternativas também fica barato. O gargalo migra da produção para decisão e verificação.

Eu consigo pedir várias implementações em paralelo. O que eu não consigo escalar na mesma velocidade é revisar tudo com atenção, decidir entre caminhos, validar comportamento real e aceitar com responsabilidade. Se eu ignoro isso, só troco falta de código por fila de revisão, retrabalho e dúvida acumulada.

A lição prática para mim é não continuar otimizando o gargalo antigo. Digitar deixou de ser a restrição principal. Agora eu preciso proteger atenção, limitar trabalho em andamento, pedir evidência junto da entrega e decidir antes o que merece ser produzido.

É por isso que eu leio o Hackiavelli, de Yagasaki7K, menos como um texto sobre IA e mais como um manual de produção para a era dos agentes. O AA aumenta a capacidade de executar. A regência é o que impede essa capacidade de virar apenas volume.
