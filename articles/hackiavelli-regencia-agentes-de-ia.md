---
title: "Hackiavelli: regência para produzir software com agentes de IA"
excerpt: 'Eu li o Hackiavelli como um manual de produção: quando executar código fica barato, o trabalho difícil passa a ser decidir, delimitar, verificar e aceitar com evidência. Domínio poupa Síntese, e engenharia de contexto vira instrumento de regência.'
image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop"
tags: ["IA", "Agentes", "Engenharia de Software"]
date: "2026-12-23T03:04:15-03:00"
---

![Código em uma tela escura, foto do Unsplash](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop)

## Introdução

Eu achava que meu gargalo era digitar código rápido. Não era: era decidir com precisão o que deveria existir e provar depois que o construído corresponde ao que eu tinha em mente.

Há problemas que não resolvemos por não entender, e outros que entendemos e mesmo assim não resolvemos por falta de meios. Algoritmo transforma decisão em mecanismo: passos finitos e sem ambiguidade, da entrada à saída. Instrução precisa reduz possibilidades; falha prevista vira regra; decisão embutida como regra me tira a mão do motor e deixa só a mão no volante. Confio em algoritmos porque, em terreno conhecido, controlo entradas, regras, estados alcançáveis, o que preservar e o que conta como solução. A confiança está na relação entre problema, processo e resolução.

Por quase toda a história do software, a máquina executava e eu pensava. Esse limite cai agora. Chamo o artefato atual de algoritmo avançado: modelo aprendido de dados, não escrito como regra, que sorteia saídas de probabilidades. Ele lê especificações, escreve e testa código, mas suas regras não podem ser lidas. A determinação que lhe falta vem de fora. Digitar deixou de ser a restrição: ou aposentamos o raciocínio, ou finalmente vivemos dele. Escolho a segunda leitura, do que pratico como Yagasaki7K.

## Capítulo 1 — Domínio poupa Síntese

### A cadeia e a tese

Traço o caminho da pergunta ao trabalho: autoridade declara intenção; intenção define objetivo; objetivo expõe problema; problema exige domínio; domínio impõe restrições; elas formam critérios de sucesso e falha; ambos viram tarefa, que aplica regras e chama a execução; o resultado passa por verificação contra a especificação e validação contra a intenção, voltando à autoridade. Verificar é construir do jeito certo; validar, a coisa certa. Só quem declarou a intenção aceita o feito dela.

Agente que recebe só a tarefa recebe pouco do que a legitima. Eu associo bem porque pistas ativam memórias; o modelo associa só sobre treinamento e contexto — regra nunca mostrada, para ele, não existe. Não é fazê-lo associar melhor, e sim mapear o contexto antes, para a associação tender a zero.

Daí a tese: domínio poupa síntese. Síntese é combinar contexto, inferir e preencher lacunas; domínio é o problema e meu comando sobre ele. Síntese é capacidade, mas não deve compensar o que o sistema já podia determinar. Se o agente descobre onde está a regra, reconstrói requisitos e infere instrução incompleta, computação reconstrói o problema em vez de resolvê-lo. Contexto é finito e seu meio é usado pior que as bordas. Sistema bem governado determina: intenção, domínio, contexto, restrições, autorização, procedimento, execução, evidência.

### Regência e engenharia de contexto

Algoritmo determina execução; Regência determina quem pode determinar o quê. É dirigir a produção quando executo cada vez mais por agentes. O Regente mantém intenção, domínio, decisão, execução e verificação em correspondência, fixando problema, propósito, informação com autoridade, restrições, delegações, operações, resultados aceitáveis, evidência, paradas e retornos ao humano. Regência torna a automação governável.

Engenharia de contexto cura tokens; engenharia de harness vira orientação em mecanismo, como linters e testes; especificação põe a intenção como fonte da verdade. O movimento é trocar controle inferencial por computacional quando formalizável. Mas isso pouco diz da autoridade: quem decide a verdade, qual fonte vale, quando voltar a uma pessoa. Contexto tenta virar disciplina de produção sem chegar lá preenchendo janela. Regência é essa disciplina; contexto, seu instrumento.

### O Manual como manual de produção

Não escrevo para convencer modelo a codar nem substituir desenvolvedores: o objeto é produzir software, com instrumentos novos. Não invento linguagem — requisito, tarefa, gate, handoff, definição de pronto, teste e backlog seguem valendo. Muda a fronteira: tarefa vai a pessoa, agente ou cadeia; handoff transfere autoridade e contexto; pronto exige correspondência entre interpretação, execução e evidência; gate vira fronteira de autoridade.

Implementar barato torna alternativas baratas e avaliação mais importante. Agentes em paralelo fazem começar superar verificar, e o gargalo migra, muitas vezes para QA humano. Máquina rodando não é produção andando. Produzir software não é produzir código: código é artefato; software corresponde a intenção, opera sob restrições, sobrevive ao tempo e é verificável. Governo o sistema que gera tarefas e decide o que permanece. A máquina executa; alguém decide o que vale executar.

### Dissecações

Na admissão pela cadeia, pedido só como tarefa faz pergunta pulada voltar como erro: pronto sem quem aceite, letra sem propósito, regra oculta quebrada, fim que não converge, brief com chutes. Pergunto antes: quem aceita; para que serve e qual estado encerra; qual problema impede; quais regras valem e onde estão; quais restrições obrigam; o que é sucesso e falha. "Não sei" vira decisão aberta; começo após confirmar o brief. Não vale para trivial reversível ou sem autoridade que responda.

Na fonte em vigor, documentos concorrentes geram documento errado, versão velha, regra inventada no silêncio ou resultado irrastreável. Nomeio documento, seção e versão; aplico só ela; silêncio vira parada e relatório; exijo a frase aplicada citada palavra por palavra. Não funciona sem regra decidida ou quando descobrir é a tarefa.

## Capítulo 2 — Autoridade e Intenção

"Quem pediu isso?" pergunta origem, propósito e quem dirá que está certo. Significado só entra no sistema de fora dos agentes.

### O cartão, a conversa e o agente

Ticket guarda lembrete da intenção, não a intenção; o requisito vive na conversa, que esclarece e carrega mudanças. Agente recebe o cartão sem a conversa, se ninguém a construir. Ou serve à letra insuficiente, ou chuta propósito e trabalha bem rumo ao chute. Faltava intenção, que nada nele supre.

Agentes alimentados só uns dos outros fazem do sistema sua fonte de significado: erro se propaga e o laço se aprova, pois avaliadores preferem as próprias saídas. O ambiente dá verdade de base e fundamenta verificação, não validação: nenhum teste diz para que o trabalho servia. Autoridade decide; agente mede, propõe e recusa; ratificar é só da autoridade.

### Intenção e normas

Declaro propósito e estado final em duas linhas: intenção e objetivo. Agente não os sabe até quem tem legitimidade declarar. Isso permite iniciativa e o faz inventar o mínimo: intenção mira a síntese inevitável, determinação poupa a evitável.

Norma é regra com legitimidade, citável como razão. Agente escreve regra, mas não a legitima; citar a própria é ser réu compondo o tribunal. Redigir é propor; ratificar é a autoridade tornar vinculante. Rascunho não é citado por código, teste ou outro rascunho — é o proposto versus aceito, os quatro olhos. Reverter regra ratificada para e pergunta.

### Ordens, entradas e matéria-prima

Ordem de trabalho documenta o que fazer, restrições e retorno; carrega tarefas e é contrato fixo, mudado por nova versão. Eu a abro; agente preenche com fontes, pergunta o que só eu respondo e deixa vazio visível o sem resposta. Template com buracos é honesto; campo inventado mente.

Instrução livre é redecidida a cada execução; comando fixo — skill, slash command, hook — é escrito uma vez, e hook com script dá controle determinístico. Recorrente vira comando; novo viaja livre, e o mais novo é a intenção. Diretiva rascunhada só vale ratificada.

Minhas notas são o mais perto da conversa original: agente lê, não edita. Silêncio não decide. Aprovo operação ou concedo classe com limites; fora disso, volta a mim. Consentimento prévio determina; inventado depois entrega a autoridade ao trabalho.

### Papéis não são pessoas

Num trabalho, uma pessoa declara e aceita, e cada decisão nomeia seu dono. Agente como product owner é papel, não legitimidade. Uso RGN para o Regente, RGN-PO para o dono humano e PO, DV, QA para agentes: RGN declara, PO propõe a ordem, RGN abre, DV constrói, gate checa, QA verifica, RGN valida.

### Como medir, intervir e anti-padrões

Meço tarefas com intenção prévia; rascunhos alterados ou recusados, pois ratificar tudo sugere carimbo; rascunhos aguardando; decisões com autor e data; recusas na validação. Intervenho nomeando autoridade-pessoa, escrevendo intenção e objetivo, abrindo a ordem, protegendo matéria-prima, registrando limites e parando só em bloqueio ou reversão documentada.

Devolver regras não decididas: silêncio gera rascunho marcado, segura-se só o dependente, nada o cita e só resposta explícita conta. Anti-padrões: autoridade implícita, autorregra citada, intenção inferida do ticket, papel por pessoa, matéria-prima editada, consentimento do silêncio.

## Capítulo 3 — Autorização

Capacidade é conseguir; autorização é ter permissão. Humano com acesso amplo muda um módulo por julgamento; agente pode mudar tudo numa execução. Limito operações, objetos e conferência.

### Acesso, julgamento e agência excessiva

Acesso vem largo e julgamento estreita. Guio-me por privilégio mínimo, mediação completa e padrão seguro por permissão. Sem saber para que o ticket não serve, corrigir um teste vira corrigir teste, função e vizinho: agência excessiva, de funções, permissões e autonomia em excesso. Defendo limitando o que a saída pode fazer, qualquer que seja a causa do erro. Prompt molda tentativa, não impõe fronteira; autorização vive a jusante. Subagente herdar todas as ferramentas inverte o padrão seguro.

Concedo antes, especificamente, como autorização de voo e permissão de trabalho. Mas agente em emergência para, não desvia; mudança não mergeada se devolve, efeito colateral não. Checo no ato e no fim. Autorização é concedida, nunca tomada; listada; imposta pelo harness; comparada depois.

### Lista, fases e ferramentas

Viaja na ordem de trabalho: agente propõe, não concede; sem concessão, recusa e pergunta. Listo operações, objetos legíveis e alteráveis e exposição a outro código. Fora da lista, proibido — "foi concedido?", não "foi proibido?". "Cuidado com o banco" não se confere.

Tarefas seguem F0 norma, F1 contrato, F2 regra, F3 exposição, F4 consumo, F5 superfície, F6 fechamento pelo gate. Cada uma atravessa só o intervalo declarado, como F1–F3; precisar fora dele para e devolve pelo PO, e alargo só em nova versão da ordem. Ferramenta não detida não é chamada: PO sem shell, QA sem edição. QA com shell e contrato contra escrever é frase, não limite — lacuna nomeada.

### Concessões permanentes e proteções

Recorrência concedo antes: tipo, lugares, escopo e razão, registrados da minha resposta e conferidos por script caminho a caminho, sem alargar a ordem. Instalação, nuvem, permissões e push na principal têm restrições próprias; tabela alterada fora do registro suspende concessões até ratificação.

Hooks pré-chamada permitem, perguntam ou recusam: push na principal é meu; exclusão e reescrita de histórico conferem concessões; matéria-prima é protegida; nuvem só com meu comando exato citado, e verbo desconhecido conta como escrita. Assinar serviço e provisionar ficam comigo. Negação precede pergunta e permissão; só autoridade levanta proibição.

Proteção por texto não vê todo efeito, e recusa não se contorna. Comparação final não desfaz efeito colateral. Proteção ruidosa eu refino, não desligo. Antes da review comparo declarado e tocado; vazamento devolve-se sem revisar, e falta de rastro é fronteira não verificada.

### Como medir, intervir e anti-padrões

Meço concessões prévias, vazamentos do gate, concessões contra uso, desvios de recusas, aprovações sem mudança e alargamentos por nova versão contra achados no gate. Intervenho listando sem "tenha cuidado", declarando intervalo e ferramentas, pondo o invariável no harness, negando primeiro e concedendo estreito o recorrente.

Nomear operações: só listadas, escopos próprios, exposição declarada, dentro do intervalo; recusado não se contorna; excesso de ferramentas relata-se uma vez; lista final cruza com diff e registro. Anti-padrões: confiança como autorização, permitido o não proibido, ferramentas padrão, boa vontade do modelo, alargamento na review, contorno, proteção desligada e concessão como licença para alargar.

## Capítulo 4 — Domínio e Restrições

Identificador 0042 guardado como 42 é aritmética certa e talvez software errado: preciso da regra do significado local. Antes limitei operações; agora o terreno de validade.

### O que vale aqui

Contrato, regra de negócio, interface e ambiente delimitam significado. Se identificadores de catálogo são texto com zeros preservados, convertê-los viola a regra mesmo com código curto e tabela arrumada. Plausibilidade é o perigo: regra comum que não vale aqui gera resultado comum e errado, e contagem de linhas não denuncia. Faltava significado local, não parsing. Resolvo antes do despacho ou exponho a ausência; fixado o significado, a implementação escolhe meio autorizado.

Domínio diz regras, ordem escolhe a parte, autorização limita operações. Restrição elimina solução violadora; preferência ordena restantes, e renomear requisito não muda sua força. Restrição aqui é validade, não gargalo produtivo.

### Fronteira e degrau admissível

"Identificadores são texto" não basta se interfaces divergem. Registro onde a regra vale, por que vale com fonte e autoridade, como provar conformidade e o que ocorre sem ela. Sem consequência, é desejo. Busco o degrau menos elaborado que atende sem descer abaixo de restrição obrigatória: importação local basta, preservar identificador não espera. Não há degrau inicial universalmente seguro.

### Lacunas, precedência e material importado

Determino regras; agente devolve lacunas. Fato faltante, como codificação, observação resolve. Regra faltante, como aceitar só linhas válidas, volta em rascunho. Conflito exige precedência ratificada ou minha decisão; dependente não vira premissa.

Precedência ordena fontes: com regra, cito-a; sem, devolvo passagens e consequências. Data nova não ratifica, tamanho não dá autoridade, exemplo não instrui. Adotar, ativar e executar material importado são atos distintos, e sua procedência viaja até eu decidir.

### Ambiente e checagem

Sem condições, resultado é evidência incompleta: registro runtime, dependências, configuração e entrada, comparando declarado e observado. Confiança não prova aprovação, nem adotar ferramenta autoriza instalar ou rodar tudo. Sem ambiente, registro evidência faltante.

Cada restrição ganha refutação: 0042 virar 42, quantidade inválida aceita, origem alterada, transferência externa. Isso sugere checagens sem provar cobertura. Corrigir checagem volta à regra; enfraquecê-la até passar inverte a direção.

### Como medir, intervir e anti-padrões

Meço restrições com fonte e evidência, conflitos resolvidos antes do dependente, ambiente declarado contra observado e violações classificadas em regra ausente, mal lida ou não imposta. Intervenho fronteirando antes de implementar, nomeando excluídos, fixando regras, definindo violações observáveis e explicitando julgamento. Discordância devolvo; desconhecimento observo.

Cercar o domínio: cobertura e exclusões, fonte por restrição, só precedência ratificada, ambiente comparado, faltas separadas, dependente retido e evidência mapeada. Trata regra emprestada, vencedor inventado, lacuna-permissão e fronteira de papel. Anti-padrões: repositório como domínio, palavra-chave como fonte, convenção como regra, exemplo como exceção, restrição como preferência, configuração como prova e verde menor que a alegação.

## Capítulo 5 — Critérios e Definition of Done

Eu já vi importador comemorar cem linhas importadas de um arquivo com cem linhas e entregar o catálogo errado: identificador sem os zeros à esquerda, quantidade inválida aceita, segunda execução duplicando tudo. A contagem estava certa; a pergunta, não.

### Aceite específico e padrão comum

Separo critério de aceite de Definition of Done. O primeiro trata do comportamento daquela entrega — preservar o identificador completo, rejeitar o arquivo misto sem tocar no destino. A segunda trata do padrão de qualquer incremento: verificações, integração, documentação e evidência. Um não cobre o outro, e nenhum dos dois faz o aceite humano por mim.

### Sucesso ao lado da falha

Critério explícito ainda premia o resultado errado. "Fazer o teste passar" é explícito, e apagar uma asserção satisfaz a frase sem corrigir defeito nenhum. Não discuto a intenção de quem explorou a brecha; interessa se a minha definição de pronto a deixou aberta. Antes de implementar, descrevo um resultado plausível que passaria na verificação e ainda trairia a intenção, e torno essa diferença observável.

### Critério respondível e três vereditos

"Rápido", "robusto" e "pronto" escondem perguntas: rápido em qual operação, com qual entrada, abaixo de qual limite? Pronto para quem? Critério meu nomeia condição, observação, comparação, evidência guardada e quem decide o significado do resultado.

Trabalho com três vereditos: **atendido**, dentro da cobertura declarada; **não atendido**, quando o observado viola a condição; **não verificado**, quando a observação falta ou é estreita demais. Ambiente indisponível não prova defeito nem produz aprovação.

### MIN, MAX e estados da entrega

Descrevo o MAX, a solução ideal, para enxergar o que ficaria de fora, e fixo o MIN: o menor resultado que satisfaz intenção e restrições. O MIN é a parada da encomenda; o MAX, referência de planejamento, não ordem para continuar. Etapa **entregue** está disponível para o gate, **fechada** passou nele, e **aceite** é minha decisão contra a intenção. Fechada não autoriza deploy. Critério pode mudar por versão nova, com histórico preservado — nunca reescrito no meio da tentativa para a falha sumir.

### Como meço, intervenho e o que evito

Meço quantos critérios nascem respondíveis no despacho e reporto os três vereditos separadamente, contra o conjunto completo: percentual sem denominador esconde mais do que mostra. Para intervir, pergunto o que um resultado aparentemente bom ainda poderia errar e escrevo a observação que expõe isso.

Evito sucesso descrito como atividade, verificação que busca o esperado no comportamento que deveria conferir, critério relaxado após a falha, evidência faltante como exigência inaplicável, entregue como fechado e MAX como desculpa para passar do MIN.

## Capítulo 6 — Contexto e como ele envelhece

Um README pode descrever um sistema que não existe mais e o link continuar funcionando. Documento com cara de útil chega intacto e traz a resposta errada.

### Documentação vira entrada

Pessoa que desconfia da página compara com o código ou pergunta a quem decidiu. Agente sem caminho autorizado de comparação transforma a frase à frente em premissa da próxima implementação. No importador, a ordem manda rejeitar o arquivo misto sem alterar o destino; um exemplo antigo mostra linhas válidas entrando e inválidas puladas. Só um descreve o comportamento encomendado, e entregar mais páginas não resolve a discordância.

### Pacote, papéis e o que falta

Chamo de **pacote** o material declarado para uma tarefa: entradas, versões, papéis, saída esperada, critérios e o que foi retido ou falta. Ordem de trabalho é encomenda e limites; contrato é regra; arquivo de teste é dado, não instrução; exemplo antigo é histórico; proposta é sugestão não decidida. Proveniência, peso, frescor e aplicabilidade são coisas distintas, e não as comprimo em "confiável".

O que falta também entra no pacote. Sem evidência do comportamento atual, inspeciona-se dentro do escopo autorizado; sem política para identificador duplicado, observação nenhuma a inventa. **Fato sem fundamento** é afirmação apresentada como estabelecida sem evidência.

### Índice aponta, cópia envelhece

Índice é ficha de catálogo: diz onde o material está, e a regra continua lida na fonte. Antes de confiar, pergunto se dá para encontrar na seção pretendida, se é a versão registrada, se tem peso por decisão ou precedência e se a afirmação ainda se sustenta. Data recente não confere autoridade.

Material **velho** precisa de revisão porque fonte ou dependência mudou; é motivo para conferir, não veredito de falsidade. **Obsoleto** foi substituído: sai da orientação ativa e fica como histórico. Contexto copiado é estoque que exige manutenção quando a fonte muda; trecho autossuficiente serve quando fonte, versão e limites viajam junto.

### Prateleira, depois triagem

Material novo pode ser útil sem pertencer à tarefa atual. Rotulo a proveniência — se falta, registro a ausência em vez de inferir autoria pelo estilo — e coloco na **prateleira**: preservado e localizável, ainda não adotado como regra ou memória. Comparo o relato que chegou com o existente. Mais detalhe escolhe a pergunta, não a fonte vencedora. Contradição segura a escolha dependente e volta com duas posições e dois caminhos. O destino do material é decisão minha, separada de executar a transferência, e silêncio não tira nada da prateleira.

### Como meço, intervenho e o que evito

Meço afirmações com fonte, observação autorizada ou dedução declarada, amostrando as relações. Intervenho trocando regra duplicada por ponteiro, rotulando derivados e carregando o não resolvido pelo handoff como pergunta.

Evito link funcionando como prova de regra atual, impressão digital igual como prova de verdade, resumo que perde quem decidiu, busca sem limite para resolver autoridade, sugestão implementada antes do destino e obsoleto removido apagando o histórico.

## Capítulo 7 — Verificação, Validação e Gate

O teste está verde e o catálogo está errado. O teste envia o arquivo misto e confere a mensagem de rejeição; ela aparece, mas o importador já gravou as linhas válidas no destino. O teste provou a mensagem, o contrato exigia que nada fosse importado.

### Três perguntas distintas

O resultado está conforme a especificação? **Verificação**, sem decidir se a especificação expressa a intenção certa. Serve à intenção? **Validação**, com evidência do uso pretendido, sem dar autoridade para aceitar ou liberar. Pode ficar? **Aceite**, ato da autoridade humana nomeada, sem virar permissão fora da encomenda. Inspecionar o destino após a rejeição é verificação; observar o operador se recuperar pode ser validação; aceitar continua sendo meu ato.

### Quem fez não julga a própria causa

Implementação, testes e avaliação final no mesmo trabalhador e na mesma conversa me devolvem uma mudança e um relato persuasivo dela. Quem faz deve testar e corrigir; falta a conferência que não parte da conclusão de quem fez. Separo produção de revisão, seguro o argumento de aprovação e torno cada achado respondível à evidência. O revisor recebe encomenda, resultado e material necessário, sem herdar a conversa da certeza. Seguro a persuasão, não o conhecimento: contrato, decisão ratificada e observação reproduzível entram com fonte, versão e papel.

### Gate e escopo do verde

**Gate** é o conjunto de verificações computacionais exigidas numa fronteira declarada, antes de promover ou fechar o resultado. Teste é pergunta implementada: se só pergunta pela mensagem, o verde nada diz sobre o destino. O esperado vem do contrato e de expectativas independentes, e o registro identifica versão, critérios, configuração, ambiente e desfecho.

Valem os três vereditos: atendido segue, não atendido volta para correção, não verificado devolve a lacuna. Não passo adiante defeito detectado esperando outra etapa achá-lo. Para examinar a verificação, entrego resultado errado controlado em ambiente isolado, no espírito do teste de mutação: variante que grava linha válida antes de rejeitar deve ser pega pela conferência do destino.

### Opinião de risco e pacote de revisão

O verificador devolve **opinião de risco**: o que examinou, veredito por critério, evidências, defeitos com consequências e o que ficou descoberto. Recomendação ajuda, sem substituir detalhes nem fingir aceite. Revisão não vira reparo em silêncio: quem corrige depois de achar precisa de revisão de quem não produziu a correção. O **pacote de revisão** junta intenção, aceitante, versões, escopo contra mudanças, gate, lacunas e decisão necessária, apontando para as evidências sem substituí-las.

### Como meço, intervenho e o que evito

Conto execuções do gate e quantas seguraram a promoção, separando falha de produto, de infraestrutura e evidência faltante. Meço escapes em coorte e janela declaradas; sem defeito encontrado, reporto ausência de observação, não zero medido. Intervenho com critério que distingue sucesso de falha plausível, distinção mecanizada e testada nos dois sentidos, e conserto da fraqueza específica revelada.

Evito testes de quem fez como revisão independente, segurar o contrato em nome de segurar a persuasão, indisponível chamado de aprovação, reparo na passagem que aprova e recomendação virando permissão de release.

## Capítulo 8 — Fila e Gargalo

Três mudanças prontas e nenhuma aceita: correção da escrita parcial, mensagem melhor e formato novo. Começar uma quarta aumenta mudanças em movimento, não necessariamente trabalho aceito.

### O que espera, e o saldo que fecha

Pedido aguardando decisão de começar é backlog. Correção admitida aguardando ambiente e mudança verificada aguardando minha decisão são trabalho em processo, mesmo com agente ocioso. Declaro item, entrada, saída e estados: meu item é a mudança encomendada, que entra na reserva de capacidade e sai no aceite ou no cancelamento final com obrigações dispostas.

O saldo é contabilidade comum: abertura mais admissões menos saídas finais igual ao fechamento. Nove admissões, seis aceites e um cancelamento levam o saldo de dois a quatro, com vazão de duas aceitas por dia — cancelamento reduz contagem sem entregar aceite. Se a limpeza do cancelado ainda roda, ele não saiu.

### Localizar a restrição

Implementação rápida pode expor limite posterior, sem provar que todo projeto trava na revisão humana. Olho os itens mais antigos: pacotes aguardando decisão, aguardando verificador, agentes aguardando ambiente ou domínio não decidido?

Uso cinco perguntas: **identificar** a etapa que impede decisão sustentada; **explorar** a capacidade existente, melhorando o pacote antes de adicionar revisor; **subordinar** a entrada ao que dá para terminar; **elevar** a capacidade que ataca o limite observado; **examinar de novo** se o limite mudou.

### Decisão examinável e dívida

**Compressão de revisão** prepara o resultado para exame seletivo: intenção, versões, evidência, lacunas e decisão necessária, com referências abertas. Evidência incompleta volta como observação faltante, disputada eu abro, intenção indecidida volta como pergunta. **Dívida de revisão** é mudança integrada ou exposta com exame ou aceite pendente, contada uma vez e com a exposição marcada.

### Lei de Little e limite de andamento

A Lei de Little relaciona médias da mesma população na mesma fronteira: itens médios igual a taxa média vezes tempo médio dentro dela. Seis itens médios com três saídas finais por dia dão dois dias médios — incluindo um eventual cancelado, logo não é tempo até o aceite. A lei confere consistência de modelo, não escolhe teto.

Escolho o limite como política para fluxo e unidade nomeados, contando reservas, bloqueados, devoluções e aguardando aceite. No teto, paro de admitir e continuo o que termina o admitido. E vaga não se promete duas vezes: conferir e reservar é operação indivisível, com dono ou mecanismo compartilhado real. Prompt pedindo cuidado não estabelece esse controle.

### Como meço, intervenho e o que evito

Registro unidade, população, fronteira, período e versão da política. Reconcilio admissões, aceites e cancelamentos com identidade e ordem dos eventos, conto vazão aceita em itens distintos e mostro a idade de cada item aberto. Meço latência do primeiro pacote completo até a decisão final, sem reiniciar o relógio nas devoluções. Intervenho pelo item mais antigo e seu bloqueio real, com teto inicial revisável — sem histórico, julgamento provisório declarado.

Evito adicionar implementadores antes de achar a restrição, contar só agente ocupado, trocar a unidade para melhorar números, confundir retrato, média e teto, tratar cancelamento como vazão e parar a verificação porque a admissão parou.

## Capítulo 9 — Trabalho Padrão: Skills como Procedimento Repetível

O nome está certo e o procedimento está velho. A revisão do importador agora exige mensagem, destino inalterado e preservação da origem, mas o despacho carrega cópia antiga que pede só a mensagem. O revisor responde bem à cópia e deixa o critério atual sem exame. Nos meus projetos em Yagasaki7K, skill é esse lugar identificado, não texto colado a cada tarefa.

### Procedimento, caso e encomenda

A parte repetível da revisão é identificar resultado e critérios, obter observações, distinguir os três vereditos e devolver evidência sem aceitar o resultado. O caso fornece versão, fixture, ambiente e uso pretendido; a ordem de trabalho, encomenda e limites. Exceção vai identificada, com autoridade, não enterrada em cópia reescrita. Se a fonte não dá para alcançar, devolvo a entrada faltante em vez de reconstruir procedimento lembrado.

### O que a skill fixa, e o que não fixa

Skill dá lugar e ponto de entrada ao procedimento, com instruções nomeadas, scripts e referências, e descoberta, carregamento e execução separados. Não torna toda execução idêntica: o modelo ainda lê entrada errado ou devolve afirmação sem sustentação. Onde a pergunta virou computacional, uso script; a skill diz quando chamar, com qual entrada e o que fazer sem a observação.

Arquivo válido não é execução bem-sucedida. Distingo pacote conforme, entrada exposta, instruções carregadas, procedimento executado e evidência sustentando o resultado. Trabalho padrão é linha de base examinável — gatilho, pré-requisitos, sequência, variação, evidência e parada.

### Papel, registro e fonte única

Papel diz pelo que o trabalhador responde; skill fornece procedimento dentro dessa responsabilidade. Carregar skill de reparo não encomenda reparo, e procedimento de release não dá direito de liberar. O **registro** declara qual comando alcança qual procedimento e quais representações gera, sem conter o corpo dele. Compor identificador já determinado é código inventado: grafia plausível continua errada se nomeia outra entrada, e convenção de nome não autoriza a operação.

Representação derivada não ganha edição independente: marco gerado como gerado, nomeio fonte e regeneração e confiro correspondência, examinando também o gerador.

### A versão realmente usada

Editar a fonte não prova que todo consumidor usa o conteúdo novo. Peço a versão realmente usada: referência e revisão ou impressão digital do procedimento, entradas relevantes e versão do resultado. Impressão digital prova correspondência de conteúdo, não ratificação, correção ou execução. Se a fonte muda durante a execução, comparo com o trabalho restante: correção de redação, critério alterado e permissão revogada têm consequências diferentes, e não troco de procedimento em silêncio no meio da evidência. Quem decide aplicabilidade e prática permanente sou eu; agente não ganha ratificação salvando proposta como skill.

### Como meço, intervenho e o que evito

Meço uso contra oportunidade: casos do gatilho, quantos receberam o procedimento pretendido e que evidência de carregamento existe. Intervenho numa reconstrução recorrente de cada vez, confirmando que o leitor alcança as instruções antes de remover a cópia, e exercitando a fronteira: fixture faltante continua faltante, comando desconhecido não vira chute.

Evito manual do papel repetido em cada prompt, nome de skill como prova de cumprimento, identificador chutado, tabela gerada editada com a fonte intacta, variante autorizada apagada e rascunho virando regra por ganhar nome de comando.

## Capítulo 10 — Handoff: custo de troca e estado epistêmico

Já abri sessão nova com um "importador corrigido, falta revisar" e o teste salvo era de ontem, a correção seguia sem commit e um comando ao destino de teste perdera a resposta final. A frase continuava fácil; o trabalho, não. Trato handoff como estado para inspecionar, não conclusão para acreditar.

### O que sobrevive e os quatro status

Preservo comissão, resultado em alteração, critérios, evidência e limites, edições inacabadas, operações de desfecho desconhecido, pergunta aberta com alternativas e custo de errar, e próxima ação permitida com seu impedimento. É o estado epistêmico fora do contexto de quem executava, sem exigir cada deliberação privada.

"Pronto" não basta. Separo status da afirmação, resultado do critério, estado terminal da execução e estado do item no fluxo. Rótulos como conhecido, inferido, assumido, contraditado, desatualizado e não verificado levam fonte, escopo e versão. Concordância de outro agente não supre observação, e execução com sucesso não aceita o item.

### Registro contestável, livro e efeito incerto

Prefiro itens examináveis: aceitação pendente, revisão e caminhos alterados, a que revisão pertence o log antigo e o que ele não prova, premissas, contradições com ambas as referências, operação interrompida e próximo passo. Resumo que vira "proposto" em "combinado" alterou autoridade.

Meu livro de trabalho é índice, não prova: reconcilio com artefatos e evidência. Alteração alheia registro só para não interferir, sem absorver nem apagar. Entrada sem resultado é discrepância, não licença para inventar.

Edição inacabada os arquivos mostram. Operação sem resposta final é diferente: repetir é ação nova. Reconcilio alvo ou recibo antes de repetir o dependente; se completou, avalio contra o critério; se não ocorreu, confiro a comissão; se é indistinguível, seguro a repetição e devolvo a lacuna. Incerteza não autoriza reset, pois limpeza também muda estado.

### Retomada, preparação e anti-padrões

Retomada recupera comissão e reconcilia estado, em sessão nova ou não; conversa mantida não atualiza afirmação, sessão nova não a torna independente. Meço preparação em intervalo declarado até a próxima ação justificável, separando espera de trabalho quando observável.

Evito: resumo polido por evidência, fim de execução por aceitação, sessão nova por exame independente, journal por prova de efeitos, resposta ausente por inação, workspace limpo por permissão de apagar e próximos passos por nova concessão.

## Capítulo 11 — Delegação, escalação e a atenção do Regente

Se o importador reprova pela terceira vez, escrevendo no destino, deixando escrita parcial e depois alterando a origem, eu não tento uma quarta vez mais confiante: devolvo problema, evidência e decisão a quem tem autoridade.

### Fronteira, permissão e regime

A comissão deixa implementação com o agente e reserva propósito, escopo e critério. Quem faz escolhe como rejeitar nos limites dados e consulta o papel dono da interface; não remove preservação da origem para facilitar. Rotas: seguir no delegado, consultar julgamento técnico ou escalar quando falta autoridade, há parada ou a consulta não resolve. Escalação leva gatilho, pergunta, evidência, tentativas, risco e decisão requerida; "continuo?" é pouco se a questão é ampliar a transação.

Antes de perguntar, confiro comissão e concessão: mesmo ato, objeto e condição não se repergunta; mudança pede aplicabilidade. Edição dentro da comissão eu faço; regra de negócio aceita eu devolvo antes de mudar.

Permissão é ato; regime de controle é o que a equipe inteira pode fazer agora, em todos os módulos. Trocar agente ou módulo não foge de restrição. Registro gatilho, ações permitidas, evidência de saída e quem autoriza transição. Escalação local difere de parar a equipe, e parada mantém o Regente alcançável sem reparo disfarçado.

### Terceira falha e escolha inspecionável

Primeira reprovação permite uma correção, segunda permite outra, terceira escala: dois loops após a primeira falha. É regra do método, não ótimo experimental. Conto revisões da entrega, com candidato e observação; trocar sessão, sintoma ou trabalhador não zera, e renomear reprovação como sonda não a apaga. Observação ausente fica não verificada, não falha fabricada. Nova abordagem registra decisão, escopo, limite e histórico.

O teto não obriga três riscos: sem permissão, reversão de decisão, efeito incerto ou achado grave escalam já. Escalação traz prévia, duas possibilidades com custos e evidência e recomendação se houver base: ampliar a transação ou adiar sem aceitar nem liberar uso inseguro. Posso recusar ambas; silêncio não é consentimento.

### Atenção, táxi e direção

Pergunto o que muda: implementação, especificação ou regra que autoriza especificações. Roteamento ajuda, mas não prova classificação nem concede ato; amostro o que não chegou a mim.

No táxi, o agente prepara escolhas delimitadas e respondo curto; na direção, conduzo a exploração comparando opções e fontes, com ideia tentativa ainda tentativa. Trocar de modo não altera permissões nem reabre o resolvido. Protejo minha atenção medindo escalações e decisões, sem declará-la gargalo por decreto. Direção nova minha é intenção nova, não erro de adivinhação alheio.

### Anti-padrões resumidos

Reperguntar o coberto; três como ciência ou cota; esconder reprovação; zerar contador; fugir do regime; escalar sem decisão; escolhas que pressupõem aprovação; silêncio como sim; rótulo como autoridade; mudar decisão aceita no código.

## Capítulo 12 — Helpers: delegar para modelos menores

Já vi helper relatar zero erros com trabalho fora da checagem: referências precisavam de prefixo para o validador vê-las, o retorno o removeu e o "limpo" era ausência de exame. Antes do modelo, delimito a evidência que julga.

### Trabalho, tamanho e necessidade

Helper faz parte delimitada para um dono que comissiona e recebe; a responsabilidade maior não some. Delego o checável computacionalmente: inventário contra fonte, conversão com campos preservados, índice contra lista. Interpretação e argumento podem ser propostos, mas seguem rascunho; forma não prova substância.

Tamanho não é papel nem permissão para ratificar regra ou aceitar o próprio resultado. Modelos pequenos em tarefas repetitivas merecem investigação, não garantia. Comparo cumprir a mesma obrigação com preparo, checagem, rejeição e correção: resposta barata que gera inspeção longa sai cara.

### Obrigações, oráculo e checagem protegida

A população esperada vem da comissão, não do que o candidato expõe. Doze referências exigidas e onze no índice não são onze sucessos: comparo identidades, pois duplicata mascara ausência. Zero checagens não aprova conjunto não vazio.

Declaro o oráculo e seu escopo: mensagem de rejeição certa não prova origem e destino intactos. Não peço ao candidato o esperado a partir da própria saída. Oráculo parcial vale pelo que cobre, com o resto visível.

Critérios, população, verificador, configuração, esperados e evidência ficam fora do editável. Exclusões e descoberta de testes também afetam cobertura. "Somente leitura" escrito não prova isolamento; uso controles do host e, sem isolamento, divulgo e examino independentemente.

### Pacote, retorno, comparação e anti-padrões

Entrego objetivo, entradas, versões, caminhos editáveis, operações, propriedades, checagem, destino e rota para entrada ausente sem chute. Contrato de retorno organiza resultado e lacunas, mas formato válido não torna verdade "testes passaram" sem teste. Sucesso do helper, verificação, estado do item e aceitação são distintos.

Comparo arranjos em amostra do trabalho real, com ausência, malformação, vazio, duplicata, fora de escopo e omissão disfarçada, em isolamento autorizado. Se a checagem não prova a propriedade, estreito ou examino mais; não baixo o critério.

Evito modelo antes do trabalho, inventar o computável, contar só o exposto, zero checagens como aprovação, candidato mudando esperado, esquema como verdade, custo só de sucessos e promover rascunho sem exame.

## Capítulo 13 — MCP: ferramentas, dados e servidores locais de contexto

A busca pela regra de rejeição trouxe discussão propondo aceitar válidas, descartar inválidas e atualizar o importador. Relevância e recuperação exitosa não tornam proposta regra. Conexão muda a chegada do material; quem decide o que ele muda sou eu.

### Protocolo e primitivas

MCP padroniza aplicação e serviços de contexto ou capacidade: host usa, cliente conecta, servidor fornece. Não fornece modelo nem decide verdade. Autor afirma, serviço recupera, host entrega, trabalhador usa sob comissão; troca exitosa prova chegada, não afirmação.

Ferramenta expõe operação e pode consultar ou agir, sem o rótulo definir efeito. Recurso expõe dado por URI para o host incorporar. Prompt MCP é template do servidor: selecionar não me faz autor nem autoriza suas propostas. Recurso pode dar a especificação, ferramenta buscar seções e prompt preparar comparação; nenhum muda política ou concede publicação. Recupero com localizador, busco com fronteira declarada e muto nomeando objetos e efeito.

### Catálogo, local e fatia da fonte

Catálogo, capacidades descobertas, definições ao modelo, chamadas e resultados são coisas distintas. Contar ferramentas não mede contexto; sem observar a requisição, custo é desconhecido.

Subprocesso ou HTTP descreve transporte, não rota de dados. Desenho onde roda, o que alcança, com quem fala, o que devolve e o que o host envia. Local pode ir à nuvem; remoto pode ser estreito e público.

Servidor de contexto entrega seleção delimitada, talvez via MCP, sem resolver conflito. Quero critério aplicável e base do status, não tudo que menciona importação: fonte, versão ou frescor, localizador, seleção, filtros, limites e conflitos ou ausências. "Aprovado" sem decisão inspecionável é lacuna. Teto de dez não prova só dez; busca vazia prova aquela busca naquele corpus.

### Proveniência, operação observada e anti-padrões

Imperativo em resultado mantém proveniência e não ganha minha autoridade. Preservo conflito, sigo o válido na comissão, seguro o dependente e devolvo: manter regra e arquivar proposta ou revisar intenção e critérios. Examinar não é obedecer, e prompt selecionado não amplia concessão.

Configurado, conectado, disponível e suficiente são estados diferentes. Falta de serviço não vira instalação automática. Timeout de escrita não prova que não escreveu: reconcilio antes de repetir. Meço catálogo, exposição, entrada, retorno e operações separadamente.

Evito declaração como execução, disponível como autorizado, prompt como texto meu, catálogo como contexto, apagar contradição, primeira página como completo, rótulo sem decisão, local como isolamento e servidor antes da necessidade.

## Capítulo 14 — Rotinas: checagens que rodam sem serem pedidas

Às nove o importador preservava `0042`; às dez mudou leitor fora do diretório vigiado; às onze o verde era das nove e o leitor já devolvia `42`. Rotina responde que mudança tornou a checagem devida, o que ela examinou e o que houve com o candidato.

### Consequência e momento

Importo `0042` em catálogo isolado e leio pela interface do próximo consumidor: espero quatro caracteres; ausência, duplicata ou `42` reprovam. Ecoar entrada não basta se armazenar descarta zeros. O esperado vem da regra e de oráculo independente, não de função do candidato que apaga zeros dos dois lados.

Auditar ontem pode ser agendado; evidência antes de testar exige promoção como evento, candidato identificado e retenção enquanto checa. Hook antes pode bloquear, depois já rodou; confiro versão e comportamento de falha. Agendador duplica ou perde horário: registro a oportunidade e até quando serve.

### Evidência, heartbeat e destino

Leio configuração, pedido, início ligado a ele, término com verificador e casos, esperado e observado e disposição com recibo. Defeito relatado e verificador quebrado podem segurar o candidato, mas só o primeiro prova reprovação do importador; o segundo é falha do caminho. Comparo identidades dos casos executados com exigidos e descubro ausência pelo portão ou calendário, não pelo log vazio.

Heartbeat prova alcance de ponto num tempo, conforme origem e identificação. Sem idade, candidato ou veredito, não prova `0042` nem promoção.

Achado vai a quem age: defeito ao revisor, quebra a quem mantém a rotina. Escrever, entregar, reconhecer e resolver diferem; fechar pede reparo ou decisão, reexecução e disposição. Quem detecta preserva `42`; corrigir no verificador destrói evidência. Reparo pede concessão ou minha decisão.

### Contar o silêncio e anti-padrões

Doze promoções ilustrativas, dez inícios com um repetido, nove resultados utilizáveis, oito aprovações, uma violação, uma quebra e dois sem início: cobertura de nove em doze. Aprovação fala do software, ausência do serviço de checagem. Quatro retenções com três recibos são três entregas confirmadas, não quatro, e nada mede todos os defeitos. Sigo até a primeira observação ausente: despacho, verificador, portão ou rota. Verde fica na revisão que o conquistou.

Evito depender de memória, último verde sem candidato, log como universo, duplicata compensando perda e alerta como autoridade de editar.

## Glossário

- **AA:** modelo probabilístico aprendido com o software que o roda. **Aceitação:** autoridade mantém o validado. **Agente:** modelo em harness com objetivo, ferramentas e loop. **Alerta:** aviso a responsável que pede resposta. **Algoritmo:** passos finitos sem ambiguidade. **Autorização:** permissão específica; capacidade não basta. **Autoridade:** declara intenção e aceita. **Gargalo:** limita a vazão do todo.
- **Fechado:** portão passou, sem ser aceitação. **Controle computacional:** teste ou análise executável. **Restrição:** condição obrigatória no domínio. **Contexto:** o que o modelo lê ao rodar. **Engenharia de contexto:** curadoria de tokens, instrumento da Regência. **Envenenamento de contexto:** erro referenciado repetidamente. **Servidor de contexto:** seleção delimitada sem ratificar. **Regime de controle:** atividades da equipe inteira e suas transições.
- **Definition of Done:** qualidade compartilhada do concluído. **Determinação:** decidir antes para não inferir. **Diretiva:** regra vigente após ratificação. **Domínio:** onde problema e solução valem. **Norma em rascunho:** proposta não citável. **Modo direção:** eu conduzo a exploração. **Estado epistêmico:** sabido, assumido e ignorado. **Status epistêmico:** suporte e incerteza com evidência. **Escalação:** decisão acima da autoridade, com evidência.
- **Agência excessiva:** dano por excesso de função, permissão ou autonomia. **Critério de falha:** condição de recusa ou parada. **Comando fixo:** procedimento chamado por nome ou evento. **Portão:** checagens de fronteira que seguram promoção. **Guarda:** permite, pergunta ou nega no ato. **Harness:** software ao redor do modelo. **Heartbeat:** alcance de ponto em tempo registrado. **Helper:** parte delimitada para um dono. **Hook:** chamada configurada por evento.
- **Controle inferencial:** julgamento de significado. **Intenção:** para que serve, declarada antes. **Privilégio mínimo:** só acesso necessário. **Domínio evita Síntese:** determinar antes poupa inferência. **MAX/MIN:** ideal que expõe omissões/menor resultado suficiente. **MCP:** protocolo com serviços de contexto ou capacidade; **ferramenta, recurso e prompt** são operação, dado por URI e template do servidor. **Norma:** regra ratificada citável.
- **Decisão aberta:** pergunta registrada da autoridade. **Precedência:** ordem autorizada em conflito. **Proveniência:** origem e caminho, sem provar verdade. **Ratificação:** ato que vincula rascunho. **Regência/Regente:** dirigir produção delegada/autoridade correspondente. **Retomada:** continuar reconciliando estado. **Contrato de retorno:** formato da volta, sem provar verdade. **Pacote de revisão:** base inspecionável para aceitar.
- **Opinião de risco:** defeitos e lacunas do verificador. **Rotina:** devido em evento ou agenda, com resposta. **Preparação:** intervalo até ação justificável. **Skill:** instruções guardadas e chamadas. **Fonte em vigor:** dona de uma regra. **Specification gaming:** letra sem desfecho. **Desatualizado:** aplicabilidade a rever. **Trabalho padrão:** base documentada de exame. **Concessão vigente:** permissão antecipada com escopo.
- **Critério de sucesso:** condição observável com evidência. **Síntese:** inferir estrutura do contexto. **Modo táxi:** escolhas delimitadas, resposta curta. **Estado terminal:** como a execução acabou. **Oráculo:** distingue esperado de incorreto. **Vazão:** aceito por tempo. **Validação/verificação:** produto certo/feito certo. **Livro de trabalho:** índice a reconciliar. **Ordem de trabalho:** entrega, restrições e retorno.

## Kit

Template pede campos de quem comissiona; prompt é texto exato, inclusive template preenchido; o frequente vira skill guardada e chamada para começar.

### Templates

**P-02** fonte em vigor; **P-03** regras não decididas em rascunho; **P-11** operações concedidas; **P-05** domínio cercado; **P-07** critério de falha primeiro; **P-16** pacote da tarefa; **P-13** verificador separado; **P-14** limite de WIP; **P-18** derivar da fonte; **P-19** reconciliar antes de retomar; **P-15** escalar na terceira falha; **P-20** checagem fora da tarefa do helper; **P-21** conexão delimitada; **P-06** restrição como checagem em fronteira, com resposta a violação ou ausência.

### Skills

**P-01 entrada em cadeia:** pergunto um a um quem aceita, finalidade e estado final, problema, regras e onde estão, restrições, sucesso e falha; "não sei" é decisão aberta e só começo após confirmação. **P-17 prateleira e triagem:** proveniência rotulada, original preservado sem adoção, relatos comparados com status, prévia e dois caminhos ao Regente, dependente segurado e destino registrado.

## Referências

Uso cada fonte pelo que estabelece: Turing, limites do decidível; Knuth, algoritmo; Boehm, verificação e validação; Collins e Loftus, associação semântica; Lopopolo, harness e QA como gargalo; Rajasekaran e colegas, engenharia de contexto; Liu e Hong e colegas, contexto longo e degradação; Böckeler, controles computacionais e inferenciais; Delimarsky, especificação como fonte; Goldratt e Little, gargalo e fluxo; Jeffries, cartão e confirmação; Krakovna e colegas, specification gaming; Breunig, envenenamento de contexto; Panickssery e colegas, autofavorecimento de avaliadores; Schluntz e Zhang, agentes com feedback e parada; doutrina de missão, intenção do comandante; Nygard, decisões registradas; Claude Code, hooks, permissões e subagentes; GitHub, papéis; Saltzer e Schroeder, mediação, padrão seguro e privilégio mínimo; OWASP, agência excessiva; FAA e HSE, autorização e permissão; Fowler, contexto delimitado; mise, configuração e confiança; Scrum, incremento e Done; NASA, realização de produto; Sharma e colegas, bajulação; Câmara dos Lordes, juiz na própria causa; Toyota, jidoka; DeMillo e colegas, teste e mutação; Kanban, fluxo; Agent Skills, especificação; Lean Enterprise Institute, trabalho padronizado e preparo; LangGraph, persistência; Young, harness longo. Belcak e colegas defendem modelos pequenos repetitivos; Barr e colegas, oráculo; MCP, protocolo e primitivas; Jones e Kelly, código com MCP; Kubernetes, CronJob; pytest, saídas; Ewaschuk, monitoramento acionável; SAE, taxonomia veicular distinta de táxi e direção. Meus registros como Yagasaki7K sustentam exemplos de grants, pacotes, retornos, granulação, índice, linhagem, filas, subagentes, MCP, heartbeat, hooks e referências fora da checagem, sem virar prova universal.
