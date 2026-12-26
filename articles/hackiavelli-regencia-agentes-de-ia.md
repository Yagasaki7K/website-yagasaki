---
title: "Hackiavelli: regência para produzir software com agentes de IA"
excerpt: 'Eu li o Hackiavelli como um manual de produção: quando executar código fica barato, o trabalho difícil passa a ser decidir, delimitar, verificar e aceitar com evidência. Domínio poupa Síntese, e engenharia de contexto vira instrumento de regência.'
image: "/articles/hackiavelli.svg"
tags: ["IA", "Agentes", "Engenharia de Software"]
date: "2026-12-23T03:16:42-03:00"
---

![Retrato em estilo clássico de um sysadmin diante de terminal e rack de servidores](/articles/hackiavelli.svg)

## Sumário

- [Introdução](#introducao)
- [Capítulo 1 - Domínio poupa Síntese](#capitulo-1-dominio-poupa-sintese)
- [Capítulo 2 - Autoridade e Intenção](#capitulo-2-autoridade-e-intencao)
- [Capítulo 3 - Autorização](#capitulo-3-autorizacao)
- [Capítulo 4 - Domínio e Restrições](#capitulo-4-dominio-e-restricoes)
- [Capítulo 5 - Critérios e Definition of Done](#capitulo-5-criterios-e-definition-of-done)
- [Capítulo 6 - Contexto e como ele fica obsoleto](#capitulo-6-contexto-e-como-ele-fica-obsoleto)
- [Capítulo 7 - Verificação, Validação e o Gate](#capitulo-7-verificacao-validacao-e-o-gate)
- [Capítulo 8 - A Fila e o Gargalo](#capitulo-8-a-fila-e-o-gargalo)
- [Capítulo 9 - Trabalho Padrão: Skills como procedimento repetível](#capitulo-9-trabalho-padrao-skills-como-procedimento-repetivel)
- [Capítulo 10 - Handoff: custo de troca e estado epistêmico](#capitulo-10-handoff-custo-de-troca-e-estado-epistemico)
- [Capítulo 11 - Delegação, Escalação e a Atenção do Regente](#capitulo-11-delegacao-escalacao-e-a-atencao-do-regente)
- [Capítulo 12 - Helpers: delegando para modelos menores](#capitulo-12-helpers-delegando-para-modelos-menores)
- [Capítulo 13 - MCP: ferramentas, dados e servidores locais de contexto](#capitulo-13-mcp-ferramentas-dados-e-servidores-locais-de-contexto)
- [Capítulo 14 - Rotinas: checagens que rodam sem serem pedidas](#capitulo-14-rotinas-checagens-que-rodam-sem-serem-pedidas)
- [Glossário](#glossario)
- [Kit prático do regente](#kit-pratico-do-regente)
- [Referências](#referencias)

## Introdução

Eu passei boa parte da minha carreira acreditando que programar era, antes de tudo, digitar código. Não no sentido bobo de apertar teclas, mas no sentido de que a parte difícil estava em transformar uma ideia vaga em instruções precisas, linha por linha, sem tropeçar na sintaxe, sem esquecer um caso de borda, sem criar uma função que funciona no meu computador e quebra em produção. Durante anos, esse foi o gargalo visível. Quem dominava a linguagem, o framework e os truques da ferramenta produzia mais rápido.

Hoje esse gargalo mudou de lugar. Digitar código deixou de ser a parte escassa. Eu peço uma tela, uma rota de API, uma migration, um teste ou um script de automação e recebo em segundos algo que, há pouco tempo, me tomaria uma tarde inteira. Isso não significa que o trabalho ficou fácil. Significa que ele ficou diferente. O que ficou escasso foi saber o que pedir, o que aceitar, o que rejeitar e como provar que o que foi gerado resolve o problema sem criar três problemas novos escondidos.

É aqui que entra uma palavra que uso o tempo todo ao pensar em inteligência artificial aplicada à engenharia de software: algoritmo. Não o algoritmo do livro didático, aquela sequência determinística que sempre produz a mesma saída para a mesma entrada. Falo de algoritmo em sentido mais amplo: um procedimento que recebe contexto, aplica regras, pondera possibilidades e devolve uma decisão. Quando escrevo um prompt, monto um fluxo de revisão ou defino critérios de aceite, também estou desenhando um algoritmo. Só que uma parte importante da execução não está mais nas minhas mãos.

Para organizar a conversa, chamo de Algoritmo Avançado, ou simplesmente AA, o modelo de linguagem que uso como parceiro de trabalho. Não é uma sigla oficial de mercado; é um nome que adoto aqui para deixar claro do que estou falando: um modelo aprendido a partir de uma quantidade enorme de dados, que não executa como uma calculadora, mas amostra respostas a partir de probabilidades. Ele não consulta uma verdade interna e devolve a resposta certa. Ele estima, token a token, qual continuação é mais provável dado o meu pedido, os arquivos que mostrei, o histórico da conversa, os exemplos que dei e os padrões aprendidos no treinamento.

Essa diferença muda tudo na prática. Se o AA fosse determinístico, bastaria escrever a instrução perfeita uma única vez. Como ele é probabilístico, a mesma instrução pode gerar respostas diferentes, e respostas plausíveis podem estar erradas com uma confiança que engana. Um código bonito, bem formatado, pode esconder uma regra de negócio inventada. Um resumo convincente pode omitir justamente o detalhe que quebra o sistema. Por isso, trabalhar bem com AA não é confiar mais. É construir um ambiente em que a confiança seja proporcional à verificação.

## Capítulo 1 - Domínio poupa Síntese

Quando digo que domínio poupa síntese, quero dizer algo concreto: quanto melhor entendo o problema, menos preciso pedir que o AA invente a solução do zero. Síntese é o ato de gerar: código, texto, estrutura, alternativas. Domínio é o conhecimento que trago antes da geração: regras do negócio, restrições técnicas, padrões do projeto, erros que já cometemos e limites que não podem ser cruzados.

Sem domínio, peço “crie um sistema de notificações” e recebo algo genérico, tecnicamente apresentável e praticamente inútil. Com domínio, peço outra coisa: “crie notificações pessoais, sem duplicar eventos, respeitando o fuso do usuário, com resumo apenas do que não foi lido e sem expor dados de outro usuário”. A segunda instrução não é só mais longa. Ela carrega decisões. E cada decisão que tomo antes poupa uma rodada de síntese errada depois.

Chamo esse papel de regência. O regente não toca todos os instrumentos, mas sabe como a peça deve soar, percebe quando um naipe entra fora do tempo e decide o que corrigir. Na engenharia com AA, sou o regente: não preciso escrever cada linha, mas preciso reconhecer quando a linha está errada, quando a arquitetura está vazando, quando uma solução simples está sendo trocada por uma abstração desnecessária. Quem não tem domínio vira plateia: assiste à geração, aplaude o que parece bonito e só descobre o problema quando o usuário reclama.

A engenharia de contexto é meu instrumento principal nessa regência. Não é colar arquivos aleatórios numa conversa e torcer. É escolher, com intenção, o que o AA precisa saber para decidir bem: o objetivo, o estado atual do código, as convenções do repositório, exemplos do padrão desejado, contraexemplos do que evitar e os limites explícitos da tarefa. Contexto bom não é contexto grande; é contexto relevante e sem ruído. Já vi respostas melhorarem mais ao remover três arquivos irrelevantes do que ao adicionar dez novos.

Ao redor disso monto o que chamo de harness: os trilhos que cercam a geração. Testes automatizados, lint, tipagem, revisão de diff, homologação, logs, feature flags, migrations revisadas e permissões mínimas. O harness transforma uma resposta probabilística em processo de engenharia. Sem ele, cada geração é um salto de fé. Com ele, a geração vira uma proposta que precisa passar por verificações objetivas antes de virar código em produção.

Na prática, trato esse conjunto como um manual de produção: não um documento burocrático, mas um roteiro vivo de como uma mudança nasce, é avaliada e entra no sistema.

- Qual problema resolvemos e para quem.
- Quais arquivos e módulos podem ser tocados.
- Quais padrões seguir, com exemplos.
- Quais testes e comportamentos precisam ser demonstrados.
- O que está fora do escopo, mesmo que pareça boa ideia.
- Como reverter se algo der errado.

Um exemplo simples: numa plataforma de gestão que desenvolvo, a tarefa era “adicionar um campo de prazo nas tarefas”. A síntese disso é trivial. O domínio, não. Prazo em qual fuso? Quem pode alterar? Quando vence, notifica quem, quantas vezes, com qual antecedência? Tarefa concluída continua gerando alerta? E se o responsável mudar no meio do caminho? Nenhuma dessas perguntas é sobre código; todas são sobre o produto. Se eu não respondo antes, o AA responde por mim, com probabilidades, e eu pago em retrabalho.

## Capítulo 2 - Autoridade e Intenção

Toda instrução que dou a um AA carrega duas coisas que nem sempre andam juntas: autoridade e intenção. Autoridade é quem pode decidir o quê. Intenção é o resultado que realmente quero alcançar. Quando as duas estão claras, o trabalho flui. Quando estão confusas, o modelo preenche o vazio com suposições - e suposição em software costuma virar bug com boa apresentação.

Aprendi a separar três níveis de autoridade. No primeiro, o AA apenas informa: pesquisa, resume, compara alternativas, levanta riscos. No segundo, ele propõe: desenha uma solução, escreve um rascunho, monta um plano, mas nada entra no projeto sem minha aprovação. No terceiro, ele executa: altera arquivos, roda comandos, prepara o commit, publica. Cada nível exige um grau diferente de confiança e de verificação. O erro mais comum, inclusive meu nos dias de pressa, é tratar uma tarefa de execução como se fosse de informação, aceitando o resultado sem o rigor que a execução exige.

Intenção é o outro lado. Muitas vezes peço uma solução quando ainda não defini o problema. Peço “otimize esta consulta” sem dizer se o critério é tempo de resposta, custo de banco ou simplicidade de manutenção. Peço “melhore esta tela” sem dizer se quero conversão, clareza ou acessibilidade. O AA escolhe uma interpretação provável; nem sempre é a minha. Por isso passei a escrever a intenção antes da tarefa, numa frase curta e verificável: “quero reduzir o carregamento desta lista para menos de um segundo sem mudar o comportamento visível”. Essa frase vale mais do que dez linhas de instrução técnica, porque permite julgar o resultado.

Resumo isso numa tabela que reviso quando um projeto começa a ficar confuso:

| Situação | Autoridade do AA | Minha responsabilidade |
| --- | --- | --- |
| Pesquisa e comparação | Informar e citar fontes | Conferir o que importa |
| Desenho de solução | Propor alternativas e riscos | Escolher e registrar a decisão |
| Implementação delimitada | Executar dentro do escopo | Revisar diff e testes |
| Produção, dados e dinheiro | Preparar, nunca concluir sozinho | Confirmar antes do ato final |

## Capítulo 3 - Autorização

Autorização é o capítulo que separa velocidade de irresponsabilidade. Com um AA capaz de gerar e executar em segundos, a pergunta deixou de ser “ele consegue fazer?” e passou a ser “ele está autorizado a fazer, nestas condições, com estas consequências?”. Trato autorização como um contrato pequeno e explícito, não como um sentimento de confiança.

No meu dia a dia, esse contrato tem quatro elementos. Primeiro, o escopo: o que pode ser alterado e, principalmente, o que não pode. Segundo, o ambiente: desenvolvimento, homologação ou produção, porque o mesmo comando muda de natureza conforme o lugar onde roda. Terceiro, a reversibilidade: se der errado, volto atrás em minutos ou passo o fim de semana restaurando backup? Quarto, a confirmação: quais atos exigem minha aprovação explícita antes de acontecer, mesmo que pareçam óbvios.

Exemplos ajudam. Autorizar o AA a refatorar uma função isolada, com testes passando, é uma coisa. Autorizar a alterar o banco em produção, apagar registros, enviar e-mails para clientes reais, publicar uma versão para todos os usuários ou mexer em credenciais é outra completamente diferente. Não porque o modelo seja “perigoso” em abstrato, mas porque as consequências são assimétricas: o ganho de velocidade é pequeno perto do custo de um erro irreversível.

Outro ponto é a diferença entre autorizar uma ação e autorizar um resultado. “Pode corrigir o bug” é autorização vaga. “Pode corrigir o bug alterando apenas o módulo de autenticação, sem mudar a API pública, com os testes existentes passando e um novo teste cobrindo o caso que falhava” é autorização de engenharia. A segunda não é burocracia; é o que me permite verificar, no final, se o feito corresponde ao permitido.

Quando algo sai do trilho, quase sempre rastreio o problema até uma autorização mal desenhada: escopo aberto demais, ambiente errado, confirmação pulada por pressa. A correção raramente é “usar um modelo melhor”. É apertar o contrato. E isso, de novo, é trabalho de domínio, não de síntese.

## Capítulo 4 - Domínio e Restrições

Se o Capítulo 1 tratou de domínio como conhecimento que poupa geração, aqui trato de domínio como fronteira. Todo sistema real vive dentro de restrições: de negócio, de lei, de custo, de prazo, de tecnologia, de equipe. Um AA sem restrições produz a solução mais provável do treinamento dele. Um AA com restrições bem declaradas produz uma solução que cabe na minha realidade.

Organizo as restrições em camadas, porque misturar tudo numa frase só gera instrução confusa. Primeiro, as de negócio: quem é o usuário, qual regra não pode ser violada, o que é sucesso em termos de produto. Depois, as técnicas: linguagem, framework, banco, padrões do repositório, limites de infraestrutura. Em seguida, as operacionais: custo mensal aceitável, quem mantém o sistema depois, qual suporte consigo oferecer. Por fim, as de risco: dados sensíveis, conformidade, segurança, o que nunca pode vazar.

Um exemplo da minha rotina: ao construir uma área administrativa, a solução “provável” sugerida por um modelo costuma envolver papéis complexos, permissões granulares e arquitetura para uma empresa de mil pessoas. Minha restrição real pode ser outra: equipe pequena, poucos usuários internos, liberação manual de acesso e custo de manutenção quase zero. Quando declaro isso, a solução muda para melhor: mais simples, mais barata e mais fácil de verificar. Restrição boa não limita a criatividade; direciona a criatividade para o problema certo.

Também existe a restrição que chamo de “não inventar”. Em sistemas com dados reais, o AA não pode inventar números, usuários, prazos, preços ou resultados para preencher uma tela ou um relatório. Se não há dado, mostra-se zero, vazio ou “sem registro”. Parece óbvio, mas é uma das regras que mais quebra na prática, porque modelos probabilísticos adoram completar padrões. Um dashboard com valores plausíveis e falsos é pior do que uma tela vazia e honesta: gera decisão errada com aparência de certeza.

Para deixar as restrições operacionais, escrevo um bloco curto que acompanha a tarefa, quase um cabeçalho de contrato:

```text
Contexto: plataforma interna, equipe pequena, dados reais
Pode: alterar o módulo de tarefas e seus testes
Não pode: mudar autenticação, apagar dados, inventar métricas
Custo: manter no plano atual de infraestrutura
Verificação: testes passando + revisão do diff + homologação
```

Esse bloco leva um minuto para escrever e economiza horas de correção. Ele também me obriga a perceber quando eu mesmo não sei a restrição. Se não consigo preencher o “não pode”, provavelmente ainda não entendi o problema o suficiente para delegar a síntese.

## Capítulo 5 - Critérios e Definition of Done

Todo trabalho com AA termina, ou deveria terminar, numa pergunta simples: como sei que isso está pronto? Se não consigo responder antes de começar, acabo aceitando a primeira resposta plausível como se fosse a certa. É para isso que servem critérios e uma Definition of Done - a definição de pronto - escrita em linguagem verificável.

Separo critérios em dois tipos. Os de aceitação descrevem o comportamento esperado para quem usa: “ao concluir uma tarefa, ela some da lista de pendências e o responsável recebe uma notificação”. Os de qualidade descrevem as condições internas: testes passando, sem regressão conhecida, código no padrão do projeto, logs suficientes para diagnosticar problema futuro. Um sem o outro distorce: só aceitação produz código frágil que “funciona”; só qualidade produz código elegante que não resolve o problema de ninguém.

A Definition of Done que uso em tarefas com AA costuma repetir esta estrutura, adaptada ao tamanho da tarefa:

- O comportamento pedido foi demonstrado, não apenas descrito.
- Os testes relevantes passam, incluindo um caso que falharia antes da mudança.
- O diff foi revisado e contém só o que estava no escopo autorizado.
- Nenhum dado foi inventado para preencher tela, relatório ou resumo.
- O caminho de reversão é conhecido e, quando necessário, testado.
- O que ficou fora do escopo foi registrado, em vez de feito em silêncio.

Repare que nenhum item é “o modelo disse que terminou”. A palavra do AA é uma proposta, não uma prova. Prova é teste verde, comportamento observado, número conferido na fonte, tela aberta no ambiente real. Essa foi, para mim, a mudança de postura mais importante: parar de avaliar a confiança da resposta e passar a avaliar a evidência do resultado.

No fundo, os cinco capítulos contam a mesma história por ângulos diferentes. A síntese ficou barata e rápida, amostrada por probabilidades a partir de dados. O que continua caro, e continua sendo meu, é o domínio que poupa síntese, a autoridade bem distribuída, a intenção declarada, a autorização explícita, as restrições que dão fronteira e os critérios que permitem dizer, com evidência, que algo está pronto. Quem domina essa parte não compete com o AA na velocidade de digitar. Compete, e vence, na qualidade de decidir.

## Capítulo 6 - Contexto e como ele fica obsoleto

Eu já perdi mais tempo com contexto velho do que com código difícil. Código difícil costuma avisar que é difícil. Contexto obsoleto chega disfarçado de certeza: uma instrução que fez sentido na semana passada, uma branch já apagada, uma regra de negócio que o cliente mudou numa ligação, uma captura de tela de uma versão que não está mais no ar. Com agentes, o problema ganha velocidade, porque o agente não hesita diante de uma premissa vencida. Ele executa, com capricho, a tarefa errada.

Por isso trato contexto como material perecível. Toda informação que entrego numa sessão precisa responder a três perguntas: de onde veio, quando foi confirmada e até quando confio nela sem conferir de novo. Se não consigo responder, aquilo não é contexto. É boato bem formatado.

Também separo o contexto em camadas, porque nem tudo envelhece na mesma velocidade:

| Camada | Exemplo meu | Obsolescência | Como trato |
|---|---|---|---|
| Preferências | Escrevo em português, resposta direta | Lenta | Registro e raramente reviso |
| Arquitetura | TypeScript, rotas protegidas | Média | Reviso a cada mudança de fase |
| Estado do trabalho | Branch atual, erro aberto | Rápida | Confirmo a cada sessão |
| Fato externo | Preço, versão de biblioteca | Muito rápida | Só vale com verificação recente |

Um exemplo concreto: numa plataforma de gestão que desenvolvo, houve uma fase com duas branches em paralelo. Depois concentramos tudo numa única branch principal. A decisão foi fácil de tomar e fácil de esquecer de propagar. Por alguns dias, instruções antigas ainda mandavam aplicar ajustes nas duas frentes. Não foi desastre, foi retrabalho puro: correção duplicada, conferência dobrada e a sensação de andar para trás. O problema não era falta de contexto. Era excesso de contexto vencido competindo com a decisão nova.

Aprendi a fazer faxina deliberada quando uma decisão muda. Não basta acrescentar a regra nova; preciso caçar a antiga onde ela estiver e aposentá-la explicitamente. Agente não entende que uma instrução revoga outra só porque apareceu depois. Se as duas continuam no material, ele pode escolher qualquer uma - ou tentar obedecer às duas e produzir um meio-termo que ninguém pediu.

Minha rotina é curta:

- Escrevo a decisão nova em uma frase e listo onde a antiga pode estar: memória do projeto, instruções, comentários, documentos.
- Substituo, não empilho. Se mantenho histórico, marco a versão antiga como encerrada, com data.
- Na abertura de uma sessão, peço confirmação rápida do estado: branch, ambiente, tarefa e restrição principal.
- Se o retorno soa como fase anterior do projeto, corrijo o contexto antes de corrigir o código.


## Capítulo 7 - Verificação, Validação e o Gate

Eu separo duas palavras que muita gente usa como sinônimas. Verificação responde se construí a coisa do jeito combinado. Validação responde se a coisa combinada era a coisa certa. Teste automatizado verde verifica. Usuário concluindo a tarefa sem me chamar no WhatsApp valida. Confundir os dois é conferir se a encomenda foi postada no endereço da caixa sem perguntar se o endereço estava certo.

Com agentes, a distinção importa ainda mais, porque agente é excelente em verificação aparente. Ele roda o build, lê o log, confere o arquivo e declara pronto com uma confiança que contagia. Mas pronto em relação a quê? Ao pedido que ele entendeu, no ambiente que ele enxergou, com os dados que ele tinha. Se o pedido estava incompleto ou o ambiente era o de teste, a verificação pode estar perfeita e a entrega continuar errada para o mundo real.

Por isso uso um gate: um portão de passagem antes de considerar algo concluído. Não é burocracia. É uma lista curta de condições que precisam estar verdadeiras ao mesmo tempo e que consigo conferir sem depender da palavra de quem executou:

1. **Evidência, não relato.** Quero a saída do teste, a tela em produção, o registro no banco ou o arquivo final. "Funcionou aqui" não é evidência.
2. **Ambiente certo.** Desenvolvimento, homologação e produção são mundos diferentes. Confirmo onde a prova foi coletada.
3. **Um caso de borda.** Além do caminho feliz: usuário sem permissão, lista vazia, dado duplicado, sessão expirada.
4. **Reversibilidade.** Se der errado, sei voltar? Há backup, branch anterior ou forma simples de desfazer?
5. **Critério de aceite original.** Volto ao pedido inicial e confiro item por item, não a minha memória dele.

Um caso me ensinou isso: uma tela de dashboard mostrava números de carga horária plausíveis, bem formatados e coerentes entre si. Passava em qualquer conferência visual. O problema é que aqueles números não vinham de registro nenhum. Eram valores de exemplo do protótipo exibidos como se fossem reais. A verificação dizia "a tela renderiza". A validação perguntaria "esse número corresponde a algo que aconteceu?". Faltou a segunda pergunta. Desde então, em tela com dado, meu gate inclui rastrear um valor até a origem. Se não consigo apontar de onde um número nasceu, ele não está pronto, por mais bonito que esteja.

Outra regra: quem executou não é a única fonte da prova. Não por desconfiança, mas porque quem constrói enxerga o que pretendia construir. Quando peço a um agente que confira o próprio trabalho, peço evidência de um lugar independente: URL pública, log do deploy, consulta ao banco, arquivo que o usuário vai baixar. A prova vem do território, não do mapa.

Verificação sem validação produz software correto para um problema imaginário. Validação sem verificação produz sorte. Eu quero as duas perguntas, nesta ordem: estamos resolvendo a coisa certa? Depois, resolvemos do jeito certo, com prova?

## Capítulo 8 - A Fila e o Gargalo

Durante um tempo, achei que meu problema era velocidade de execução. Se tivesse mais agentes em paralelo, entregaria mais. Multipliquei as frentes e descobri a verdade incômoda: a fila não estava na execução, estava em mim. Eu era o gargalo que revisava, aprovava, decidia e destravava. Gerar trabalho ficou barato. Absorver trabalho continuou caro.

Não adianta acelerar a etapa rápida se o ponto estreito continua o mesmo. Só aumenta o estoque de coisas esperando - e estoque de trabalho em andamento tem custo: o contexto esfria, a decisão expira, os arquivos entram em conflito e gasto mais tempo relembrando onde parei do que avançando.

Hoje enxergo meu fluxo em três filas:

| Fila | O que espera | Meu limite prático | Sinal de alerta |
|---|---|---|---|
| Decisão | Perguntas que só eu respondo | Poucas, respondidas em lote | Agente parado esperando |
| Revisão | Entregas para conferir | No máximo duas por vez | Revisão virando leitura apressada |
| Execução | Tarefas liberadas | Conforme a revisão aguenta | Muita coisa pronta, nada aprovado |

O limite mais importante é o da revisão, porque é onde a qualidade mora. Se aceito entregas mais rápido do que consigo conferir com atenção, não ganho velocidade: converto revisão em carimbo, e é no carimbo que o erro passa sorrindo. Prefiro fila de execução menor e revisão honesta a uma pilha de resultados que finjo ter avaliado.

Para lidar com o gargalo sem fingir que ele não existe, adotei três práticas. A primeira é agrupar decisões: em vez de responder perguntas picadas ao longo do dia, junto as do mesmo projeto e respondo de uma vez, com o contexto fresco. Cada interrupção me tira de um raciocínio e cobra pedágio para voltar.

A segunda é limitar o trabalho em andamento de forma explícita. Se já tenho duas entregas esperando revisão, não abro uma terceira frente, por mais tentadora que seja. Fecho o que está aberto. É a regra que mais quebro quando estou animado com um projeto novo - justamente por isso ela precisa estar escrita, e não depender da minha força de vontade no dia.

Um exemplo meu: numa semana de ajustes intensos numa plataforma, abri frentes de interface, notificações, convites e relatórios quase ao mesmo tempo. Cada agente entregou rápido. Eu, não. Passei o fim de semana revisando com a sensação de estar atrasado em relação ao que já estava "pronto". Na semana seguinte, uma frente por vez, entrega menor e conferência imediata. O total entregue foi maior, e terminei sabendo o estado de tudo. Menos paralelismo, mais fluxo. Eu já conhecia isso da teoria; precisei viver para acreditar.

A pergunta que faço hoje não é "quantos agentes consigo rodar?". É "quantas entregas consigo absorver bem por dia?". A resposta honesta dimensiona todo o resto.

## Capítulo 9 - Trabalho Padrão: Skills como procedimento repetível

Toda vez que explico a mesma coisa pela terceira vez, sei que aquilo deixou de ser instrução e virou procedimento esperando para ser escrito. Foi assim que comecei a tratar skills: não como truques espertos, mas como trabalho padrão. Um documento curto que descreve como uma tarefa recorrente deve ser feita, na mesma ordem e com os mesmos cuidados, independentemente de quem executa naquele dia - eu, um agente ou alguém da equipe.

O princípio é antigo: se o jeito certo de fazer algo só existe na cabeça de uma pessoa, o processo depende da memória e do humor dela. Escrito e acessível, o jeito certo reduz a variação, e o erro vira exceção investigável em vez de padrão silencioso. Com agentes isso é ainda mais verdade, porque eles não lembram do que combinamos ontem se aquilo não estiver registrado onde eles leem.

Uma skill minha costuma ter esta estrutura:

- **Quando usar:** a situação que dispara o procedimento.
- **Quando não usar:** os limites, porque procedimento fora de contexto vira estrago organizado.
- **Entradas necessárias:** o que precisa estar em mãos antes de começar.
- **Passos:** a sequência, na ordem, sem depender de inspiração.
- **Conferências:** onde se para e se verifica antes de seguir.
- **Saída esperada:** o formato da entrega, para quem recebe não adivinhar.
- **Erros conhecidos:** o que já deu errado e como reconhecer cedo.

A parte mais valiosa é a dos erros conhecidos. Passo a passo qualquer um escreve num dia bom. O que a skill carrega de verdade é a cicatriz: o campo que sempre vem vazio, a ordem que parece indiferente mas não é, a conferência que todo mundo pula e depois cobra caro. Registrar isso transforma experiência individual em patrimônio do processo. O próximo executor não precisa tropeçar na mesma pedra para aprender onde ela fica.

Um exemplo prático: emitir uma nota fiscal mensal recorrente para um cliente. O documento anterior serve como modelo, não como verdade. Minha skill manda conferir os dados contra o contrato vigente, montar a descrição completa, apresentar um resumo e parar para minha confirmação antes de emitir. Também registra que o arquivo final eu baixo manualmente. Sem esse roteiro, cada mês seria uma negociação nova com a minha memória. Com ele, vira rotina curta e auditável, e o agente sabe exatamente onde parar e me chamar.

Mas trabalho padrão tem um risco que vigio: virar liturgia. Skill que ninguém questiona envelhece igual a contexto, e procedimento vencido executado com disciplina é só erro consistente. Por isso reviso as skills quando algo dá errado ou o processo muda. A pergunta não é "seguimos o procedimento?", e sim "o procedimento continua merecendo ser seguido?". Etapa que não protege nada nem melhora a saída, sai. Padrão bom é o menor conjunto de passos que ainda garante o resultado.

No fim, skill é como escalo sem multiplicar meu gargalo: cada procedimento bem escrito é uma decisão que não preciso tomar de novo, uma explicação que não preciso repetir e uma revisão mais fácil, porque sei exatamente o que deveria ter acontecido.

## Capítulo 10 - Handoff: custo de troca e estado epistêmico

Handoff é o momento em que o trabalho muda de mãos: de mim para um agente, de um agente para outro, de uma sessão para a seguinte, ou de hoje para mim mesmo amanhã de manhã. Já tratei isso como detalhe administrativo. Hoje trato como uma das etapas mais caras do processo, porque é nela que o entendimento vaza.

O custo de troca não é só o tempo de explicar. É o que se perde na tradução: o motivo de uma escolha, a alternativa descartada e por quê, a dúvida que ficou aberta, o grau de confiança em cada informação. Quando recebo um handoff pobre, não recebo só menos dados. Recebo dados sem etiqueta, e passo a tratar chute e fato com o mesmo respeito. Aí mora o que chamo de estado epistêmico: o mapa do que sabemos, do que achamos que sabemos e do que sabemos que não sabemos.

Um bom handoff separa essas três zonas explicitamente:

| Zona | O que entra | Exemplo |
|---|---|---|
| Fato confirmado | Verificado em fonte ou evidência | "O deploy subiu e a página responde em produção" |
| Inferência | Conclusão provável, sem prova | "O erro parece ser sessão expirada; não testei" |
| Desconhecido | Pergunta aberta que importa | "Não sei se o cliente aprovou o novo texto" |

Isso parece preciosismo até o dia em que evita um estrago. Já recebi entrega em que uma suposição razoável vinha escrita com a mesma firmeza de um fato testado. Construí em cima dela, o agente seguinte também, e só na ponta descobrimos que a base era um palpite. Se a frase viesse marcada como inferência, qualquer um de nós teria conferido antes de empilhar trabalho sobre ela. Marcar a incerteza não enfraquece a entrega; é o que a torna utilizável por outra pessoa.

Além disso, meu handoff padrão carrega sempre os mesmos itens:

- **Objetivo em uma frase:** o que está sendo tentado, sem rodeio.
- **Onde parou:** o último ponto concreto, com arquivo, tela ou etapa nomeados.
- **Caminhos descartados:** o que já foi testado e não funcionou, para ninguém repetir o beco.
- **Restrições vigentes:** o que não pode ser feito, mesmo parecendo atalho.
- **Próximo passo:** uma ação sugerida, não uma lista de possibilidades.
- **Critério de pronto:** como quem recebe sabe que terminou.

O item que mais economiza tempo é o dos caminhos descartados. Sem ele, cada novo executor refaz as mesmas tentativas, com o mesmo otimismo, e chega aos mesmos becos. Com ele, o handoff carrega não só o progresso, mas o mapa dos buracos. É a diferença entre passar a bola e passar a bola com o campo desenhado.

Se eu resumisse os capítulos anteriores numa frase, seria esta: contexto atualizado, verificação com validação, fila sob controle e procedimento escrito só funcionam se, a cada troca de mãos, o entendimento viajar junto com a tarefa. Handoff é onde o sistema prova se é sistema ou se era só uma pessoa segurando tudo na cabeça. Eu prefiro o sistema. Minha cabeça agradece - e quem trabalha comigo também.

## Capítulo 11 - Delegação, Escalação e a Atenção do Regente

Eu demorei para entender que delegar para um agente não é só pedir uma tarefa e esperar o resultado. Quando trabalho sozinho, sei o que já tentei, o que descartei e onde o problema ainda está nebuloso. Quando passo a tarefa adiante, preciso transformar esse contexto implícito em instrução verificável. Sem isso, eu não delego: transfiro a confusão.

Antes de delegar, separo três coisas. Primeiro, o objetivo: o que precisa existir quando a tarefa terminar. Segundo, os limites: o que não pode ser alterado, quais arquivos estão fora do escopo e quais decisões já foram tomadas. Terceiro, o critério de aceite: como vou saber, olhando o resultado, se aquilo está pronto ou apenas parece pronto.

Um exemplo simples: pedi para um agente “melhorar a tela de tarefas” de um painel que eu mantinha. O resultado veio bonito, mas mudou nomes de status que a equipe usava, escondeu filtros importantes e criou uma animação que atrasava o uso diário. O problema não foi capacidade do modelo, foi meu pedido. “Melhorar” é opinião, não objetivo. Quando reformulei - manter os status, preservar os filtros, reduzir o espaçamento dos cards e garantir uso em monitor pequeno - a entrega foi menor, menos impressionante e muito mais útil.

Também delego em camadas. Mantenho comigo decisões de produto, mudanças irreversíveis e tudo que envolve dinheiro, acesso ou dados de outras pessoas. Para o agente, entrego investigação, rascunho, comparação de alternativas, implementação delimitada, testes e revisão. Não é regra de status, é regra de responsabilidade: quem assina a decisão precisa entender o que está assinando.

Escalação é a outra metade. Escalar não é chamar alguém mais importante quando dá problema; é reconhecer cedo que a tarefa mudou de natureza. Uma correção de texto pode virar dúvida de regra de negócio. Um ajuste de layout pode revelar dados inconsistentes. Um erro de login pode ser cookie expirado ou permissão aplicada errado. Se o agente insiste no nível errado, produz movimento sem progresso.

Por isso incluo pontos de parada nas instruções: parar e me chamar diante de contradição entre pedido e código, necessidade de apagar dados, dependência nova, custo inesperado ou toque em área fora do escopo. Isso não enfraquece a autonomia. Autonomia sem ponto de parada vira teimosia automatizada.

A atenção do regente é o recurso mais escasso. Chamo de regente quem coordena - eu ou um agente principal orquestrando outros. O regente não precisa fazer tudo, mas precisa saber onde olhar. Se gasto atenção revisando cada vírgula de um rascunho descartável, sobra pouco para conferir a migração que pode derrubar a produção. Se não reviso nada, viro carimbo.

Classifico o que merece atenção em três níveis. Baixo: tarefas reversíveis e de pouco impacto, como organizar lista ou resumir documento; confiro por amostragem. Médio: implementação que afeta usuários, mas pode ser revertida, como tela nova ou relatório; reviso o resultado e peço evidência de verificação. Alto: ação irreversível ou sensível - publicar, apagar, cobrar, conceder acesso, enviar mensagem em meu nome; quero resumo completo e aprovo explicitamente.

Por fim, peço registro curto do que foi feito, descartado e deixado pendente. Não quero relatório literário, quero rastreabilidade. Se amanhã eu não lembrar por que um campo foi renomeado, o registro me salva. Se outro agente continuar, não precisa adivinhar meu raciocínio. Memória boa não é lembrar de tudo: é deixar o caminho marcado nos lugares certos.

## Capítulo 12 - Helpers: delegando para modelos menores

Nem toda tarefa merece o modelo maior. Uso modelos menores como helpers para trabalhos delimitados: classificar itens, extrair campos, resumir registros, gerar variações, conferir padrão, transformar lista bagunçada em tabela. São tarefas em que velocidade, custo e volume importam mais que raciocínio profundo.

Meu erro comum era tratar helper como agente completo em miniatura. Eu passava pedido aberto, cheio de contexto, e esperava julgamento. O resultado era plausível e errado nos detalhes. Modelo menor funciona melhor com entrada clara, saída clara e pouca margem de interpretação. Se preciso explicar três exceções e duas regras de negócio, provavelmente não é tarefa de helper.

Um uso que funciona é triagem. Quando recebo dezenas de itens e preciso separar urgente, rotina e espera, defino as categorias, dou dois ou três exemplos de cada uma e peço saída em estrutura fixa. O helper classifica; eu reviso os casos limítrofes. O ganho não é eliminar minha revisão, é fazer eu revisar primeiro o que importa.

Outro uso é extração. Em vez de pedir que o modelo “entenda” um documento inteiro, peço campos específicos: data, responsável, valor, prazo, status. Se o campo não existir, deve voltar vazio, não inventado. Essa instrução simples - “se não estiver no texto, deixe em branco” - evita muito erro. Modelo de linguagem gosta de completar padrões; meu trabalho é impedir que ele complete o que não foi dado.

Minha regra é simples: helper recebe tarefa estreita, com exemplo e critério de parada. Evito pedir decisão de arquitetura, interpretação de regra ambígua, tratamento de exceção rara ou ação sobre sistema real sem supervisão. Também evito encadear muitos helpers sem conferência no meio: um erro pequeno na primeira etapa vira premissa da segunda, e o resultado final pode ser coerente construído sobre dado falso.

Quando o volume é grande, testo antes com amostra pequena. Pego dez itens, rodo a instrução, confiro manualmente e ajusto o pedido. Só depois processo o restante. A amostra revela se as categorias estão claras, se a saída está estável e se o modelo inventa campos. Sem amostra, descubro o problema quando já tenho centenas de resultados errados.

Helper bom é o que consigo supervisionar sem esforço. Se revisar a saída dá mais trabalho que fazer a tarefa, a delegação falhou. Se ele entrega primeira versão organizada, com incertezas marcadas, cumpriu o papel. Não preciso que seja brilhante; preciso que seja previsível.

## Capítulo 13 - MCP: ferramentas, dados e servidores locais de contexto

Por muito tempo, meu uso de agentes foi limitado ao texto que eu colava na conversa. Copiava trecho de código, descrevia um erro, resumia um documento e torcia para ter incluído o contexto certo. Quando faltava contexto, o modelo preenchia a lacuna com suposição razoável. Às vezes acertava; às vezes inventava função que não existia ou comportamento que o sistema não tinha.

O MCP, Model Context Protocol, entra nesse ponto. Do jeito que uso, é uma forma padronizada de conectar o modelo a ferramentas e fontes de contexto: arquivos, banco de dados, repositórios, agenda, documentos e sistemas internos. Em vez de eu ser o mensageiro que copia e cola tudo, o agente consulta a fonte certa, dentro dos limites que configurei.

Isso muda a natureza da pergunta. Sem ferramentas, pergunto “o que você acha que está acontecendo?” e convido opinião. Com ferramentas, peço “consulte os registros, compare com o código e mostre onde divergem” e exijo evidência. Eu prefiro evidência.

Mas acesso aumenta risco. Agente que só lê texto erra no texto; agente conectado pode apagar arquivo, alterar registro, enviar mensagem ou expor dado que não deveria sair daquele ambiente. Por isso, ao configurar um servidor MCP, penso primeiro em permissão, não em conveniência: o que ele pode ler, o que pode escrever, quais ações exigem minha aprovação e quais dados nunca devem ser acessados por aquela conexão.

Gosto especialmente de servidores locais de contexto. Um servidor local pode expor estrutura de repositório, documentos internos, scripts de verificação e consultas somente leitura a um banco de desenvolvimento. O agente trabalha com material real, mas na minha máquina ou rede, com escopo limitado. É bem diferente de jogar tudo em serviço externo sem saber o que foi compartilhado.

Exemplo prático: em um projeto web, permito que o agente leia o repositório, rode testes e consulte a documentação interna, mas sem acesso às variáveis de produção. Ele investiga o bug, propõe correção e mostra resultado dos testes. Se precisar de segredo real, para e me chama. Essa fronteira é saudável: segredo não é contexto comum, é credencial, e credencial merece tratamento separado.

Outro exemplo é documentação viva. Em vez de manual enorme que ninguém atualiza, exponho as fontes que já existem: README, notas de decisão, esquema do banco, lista de rotas. O agente responde a partir delas. Quando a fonte está desatualizada, o erro aparece e corrijo a fonte, não só a resposta. Com o tempo, a documentação deixa de ser enfeite e vira infraestrutura.

Trato MCP como porta com fechadura, não parede derrubada: chave limitada, registro de passagem e possibilidade de fechar quando eu quiser. Com essa disciplina, o ganho é grande - menos cópia manual, menos suposição, mais verificação. Sem ela, o ganho vira exposição.

## Capítulo 14 - Rotinas: checagens que rodam sem serem pedidas

Existe um tipo de trabalho que só lembro de fazer quando já deu problema: conferir se o site continua no ar, se o certificado está perto de vencer, se uma fila acumulou, se o backup rodou, se uma página importante mudou. São checagens simples, mas dependem de memória humana, e memória humana é um péssimo agendador.

Rotinas são checagens programadas que rodam sem eu pedir, dentro de regras que defini antes. Elas observam, comparam com o estado anterior e só me chamam quando há algo relevante. Rotina boa é silenciosa quando está tudo normal. Se ela avisa todo dia que nada mudou, em pouco tempo paro de ler - e ignoro também o aviso importante.

Monto rotinas com quatro elementos. Fonte: onde buscar a informação. Comparação: o que conta como mudança. Filtro: o que merece aviso e o que é ruído. Ação permitida: só avisar ou também corrigir algo simples? Na maioria dos casos, prefiro que avise e pare. Automação que corrige sozinha, sem eu entender o critério, pode trocar um problema pequeno por um novo.

Um exemplo meu é acompanhar atualizações de ferramentas e jogos que uso. Não quero abrir dez páginas por dia para saber se saiu versão nova. A rotina verifica, compara com a última versão conhecida e avisa apenas se houver novidade dentro do que pedi. Se nada mudou, silêncio. Se mudou, recebo resumo curto do que importa para meu uso, não cópia integral de notas que não vou ler.

Outro exemplo é monitoramento de projeto. A rotina verifica se a página principal responde, se o formulário de contato continua acessível e se algum erro óbvio apareceu depois de uma publicação. Isso não substitui teste de verdade, mas pega a falha que envergonha: site fora do ar, página quebrada, link principal morto. Prefiro descobrir por aviso automático do que por mensagem de cliente.

Também uso rotinas para obrigações recorrentes: documento fiscal, renovação, revisão de pendência, conferência periódica de lista. A rotina não executa a obrigação por mim; ela me coloca diante dela com antecedência para agir com calma. Lembrete em cima da hora é só forma educada de registrar o atraso.

O maior cuidado é com falso positivo. Aviso demais destrói credibilidade; aviso de menos vira enfeite. Ajusto o filtro pelo incômodo real, porque cada aviso desnecessário me ensina a ignorar o próximo. Prefiro poucas rotinas bem escolhidas e reviso de tempos em tempos se ainda fazem sentido. Rotina que ninguém lê deve ser corrigida ou desligada.

Quando funciona bem, a rotina devolve atenção. Paro de carregar na cabeça uma lista de conferências pequenas e confio em um sistema que só fala quando precisa. Isso não elimina minha responsabilidade - se a rotina falhar, o problema continua meu - mas muda onde gasto energia: menos vigilância manual, mais decisão quando o aviso chega.

## Glossário

| Termo | Como eu uso |
| --- | --- |
| Agente | Modelo com instruções, contexto e, às vezes, ferramentas, capaz de executar etapas de uma tarefa. |
| Regente | Quem coordena, define limites, distribui tarefas e decide onde gastar atenção. |
| Delegação | Passar tarefa com objetivo, limites e critério de aceite claros. |
| Escalação | Parar e chamar o responsável quando a tarefa muda de natureza ou entra em área sensível. |
| Helper | Modelo menor em tarefa estreita e fácil de conferir, como triagem ou extração. |
| MCP | Protocolo para conectar modelos a ferramentas e fontes de contexto de forma padronizada. |
| Servidor local de contexto | Serviço na minha máquina ou rede que expõe arquivos e consultas com escopo limitado. |
| Rotina | Checagem programada que compara estados e avisa só quando há mudança relevante. |
| Critério de aceite | Condição observável que define se a entrega está pronta. |
| Ponto de parada | Situação combinada em que o agente interrompe e pede decisão humana. |
| Amostra de teste | Conjunto pequeno usado para validar a instrução antes do volume inteiro. |
| Falso positivo | Aviso que indica problema onde não havia nada relevante. |
| Contexto | Arquivos, decisões, limites, exemplos e dados necessários para a tarefa. |
| Evidência | Resultado verificável: teste executado, registro consultado, tela conferida. |

## Kit prático do regente

Checklist que reviso antes de delegar tarefa relevante ou montar automação nova:

- [ ] Objetivo escrito em frase verificável, sem verbos vagos como “melhorar”.
- [ ] Limites listados: arquivos, áreas e decisões que não mudam sem minha aprovação.
- [ ] Critério de aceite definido: o que estará visível, testado ou registrado.
- [ ] Risco classificado: reversível e barato, reversível com impacto, ou sensível.
- [ ] Nível de modelo escolhido: helper para tarefa estreita, modelo forte para julgamento.
- [ ] Exemplos incluídos quando há classificação, extração ou formato de saída.
- [ ] Campos ausentes devem ficar vazios, nunca preenchidos por suposição.
- [ ] Pontos de parada definidos para contradição, custo, exclusão e mudança de escopo.
- [ ] Ferramentas com leitura separada de escrita e acesso mínimo necessário.
- [ ] Segredos e credenciais fora do contexto comum de trabalho.
- [ ] Amostra pequena testada antes de processar volume grande.
- [ ] Evidência pedida, não só a afirmação de que funcionou.
- [ ] Decisões, descartes e pendências registrados onde eu encontro depois.
- [ ] Rotinas com fonte, comparação, filtro de aviso e ação permitida definidos.
- [ ] Rotinas silenciosas quando nada relevante muda.
- [ ] Frequência e horário compatíveis com minha capacidade de reagir.
- [ ] Rotinas ruidosas corrigidas ou desligadas.
- [ ] Minha atenção reservada para produto, dinheiro, acesso, publicação e dados de terceiros.

## Referências

Mantenho projetos, estudos e registros públicos de trabalho nos canais abaixo, referência para os exemplos práticos citados ao longo do artigo:

- Yagasaki7K no GitHub: github.com/Yagasaki7K
- Site pessoal: yagasaki.vercel.app

Os conceitos de delegação, escalação, helpers, MCP e rotinas foram descritos a partir da minha prática como engenheiro de software, com exemplos adaptados da minha rotina de projetos, automações e manutenção de sistemas.
