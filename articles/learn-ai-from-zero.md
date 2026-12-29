---
title: "Curso: Aprenda AI do Zero"
excerpt: '51 cursos e guias gratuitos para sair do nunca ter programado até construir seus próprios agentes de IA.'
image: "/gallery/8166a182-5e73-44a1-b0bd-9c6aeb61b33c.jpg"
tags: ["IA", "Aprendizado", "Carreira"]
date: "2026-12-28"
---

![](/gallery/8166a182-5e73-44a1-b0bd-9c6aeb61b33c.jpg)

Eu montei este roteiro do jeito que eu gostaria de ter recebido quando comecei: sem enrolação, sem curso pago no meio do caminho e sem aquela lista infinita de links que ninguém sabe em que ordem abrir. São 51 cursos e guias gratuitos, organizados em 7 partes, para você sair do nunca ter programado até construir, publicar e proteger os seus próprios agentes de IA.

A ordem importa. Primeiro você aprende a programar, porque IA sem código vira só conversa com chatbot. Depois vêm os fundamentos, para você entender o que um modelo realmente faz. Aí entram os modelos de linguagem, a construção de aplicações, os agentes, a parte de colocar no ar e, por fim, imagens, voz e o resto do ecossistema. Se você seguir a trilha até o fim, não vai só saber usar IA: vai saber construir com ela.

## Sumário

- [Como usar este roteiro](#como-usar-este-roteiro)
- [Parte 1 - Aprenda a programar](#parte-1---aprenda-a-programar)
  - [1. Automate the Boring Stuff](#1-automate-the-boring-stuff)
  - [2. CS50 Python (Harvard)](#2-cs50-python-harvard)
  - [3. freeCodeCamp](#3-freecodecamp)
  - [4. Learn Git Branching](#4-learn-git-branching)
  - [5. The Missing Semester (MIT)](#5-the-missing-semester-mit)
  - [6. SQLBolt](#6-sqlbolt)
  - [7. Select Star SQL](#7-select-star-sql)
- [Parte 2 - Fundamentos de IA](#parte-2---fundamentos-de-ia)
  - [8. Elements of AI](#8-elements-of-ai)
  - [9. Machine Learning Crash Course (Google)](#9-machine-learning-crash-course-google)
  - [10. Neural Networks (3Blue1Brown)](#10-neural-networks-3blue1brown)
  - [11. ML for Beginners (Microsoft)](#11-ml-for-beginners-microsoft)
  - [12. AI for Beginners (Microsoft)](#12-ai-for-beginners-microsoft)
  - [13. Kaggle Learn](#13-kaggle-learn)
  - [14. Practical Deep Learning (fast.ai)](#14-practical-deep-learning-fastai)
  - [15. Deep Learning 6.S191 (MIT)](#15-deep-learning-6s191-mit)
  - [16. CS229 (Stanford)](#16-cs229-stanford)
- [Parte 3 - Modelos de linguagem](#parte-3---modelos-de-linguagem)
  - [17. LLM Course (Hugging Face)](#17-llm-course-hugging-face)
  - [18. The Illustrated Transformer (Jay Alammar)](#18-the-illustrated-transformer-jay-alammar)
  - [19. Neural Networks: Zero to Hero (Karpathy)](#19-neural-networks-zero-to-hero-karpathy)
  - [20. LLMs from Scratch (Raschka)](#20-llms-from-scratch-raschka)
  - [21. Smol Course (Hugging Face)](#21-smol-course-hugging-face)
  - [22. CS224N (Stanford)](#22-cs224n-stanford)
  - [23. CS336 (Stanford)](#23-cs336-stanford)
- [Parte 4 - Construa](#parte-4---construa)
  - [24. Prompt Engineering Guide](#24-prompt-engineering-guide)
  - [25. Interactive Prompt Tutorial (Anthropic)](#25-interactive-prompt-tutorial-anthropic)
  - [26. Anthropic Courses](#26-anthropic-courses)
  - [27. Courses for Developers (DeepLearning.AI)](#27-courses-for-developers-deeplearningai)
  - [28. Claude Cookbooks](#28-claude-cookbooks)
  - [29. OpenAI Academy](#29-openai-academy)
  - [30. Generative AI for Beginners (Microsoft)](#30-generative-ai-for-beginners-microsoft)
  - [31. Open-Source AI Cookbook (Hugging Face)](#31-open-source-ai-cookbook-hugging-face)
  - [32. FastAPI Tutorial](#32-fastapi-tutorial)
- [Parte 5 - Agentes](#parte-5---agentes)
  - [33. Building Effective Agents (Anthropic)](#33-building-effective-agents-anthropic)
  - [34. Hugging Face Agents Course](#34-hugging-face-agents-course)
  - [35. OpenAI Agents SDK](#35-openai-agents-sdk)
  - [36. LangGraph Academy](#36-langgraph-academy)
  - [37. Model Context Protocol (MCP)](#37-model-context-protocol-mcp)
  - [38. CrewAI](#38-crewai)
  - [39. AutoGen (Microsoft)](#39-autogen-microsoft)
- [Parte 6 - Coloque no ar](#parte-6---coloque-no-ar)
  - [40. Docker - Get Started](#40-docker---get-started)
  - [41. Gradio e Hugging Face Spaces](#41-gradio-e-hugging-face-spaces)
  - [42. GitHub Actions](#42-github-actions)
  - [43. Vercel Docs](#43-vercel-docs)
  - [44. LangSmith (observabilidade e avaliações)](#44-langsmith-observabilidade-e-avaliacoes)
  - [45. OWASP Top 10 for LLM Applications](#45-owasp-top-10-for-llm-applications)
- [Parte 7 - Imagens, voz e mais](#parte-7---imagens-voz-e-mais)
  - [46. Hugging Face Diffusion Models Course](#46-hugging-face-diffusion-models-course)
  - [47. ComfyUI](#47-comfyui)
  - [48. Whisper (OpenAI)](#48-whisper-openai)
  - [49. Coqui TTS](#49-coqui-tts)
  - [50. Hugging Face Computer Vision Course](#50-hugging-face-computer-vision-course)
  - [51. OpenAI Realtime API (voz)](#51-openai-realtime-api-voz)

## Como usar este roteiro

Siga a ordem. Eu sei que é tentador pular direto para agentes, porque é a parte que aparece em todo vídeo, mas agente sem base vira um emaranhado de chamadas de API que você não sabe depurar. Cada parte prepara a próxima, e os recursos dentro de cada parte também estão em sequência pensada.

O ritmo que eu recomendo é simples: um recurso por vez, com prática no mesmo dia. Assistir aula sem escrever código é entretenimento, não aprendizado. Para cada curso, reproduza os exemplos, quebre alguma coisa de propósito, conserte e só então avance. Se um tópico parecer fácil demais, acelere; se parecer impossível, volte um passo em vez de desistir.

No fim de cada parte eu deixo um projeto prático. Ele não é opcional. É o projeto que transforma o que você estudou em algo que você consegue mostrar, colocar no portfólio e usar de verdade. Guarde tudo no GitHub desde a Parte 1, mesmo o código feio. Daqui a alguns meses, esse histórico vai valer mais do que qualquer certificado.

Uma última coisa: quase todo o material está em inglês. Não deixe isso te travar. Você vai pegar o vocabulário técnico rápido, e entender inglês técnico é parte do trabalho de quem constrói com IA.

## Parte 1 - Aprenda a programar

O objetivo desta parte é um só: você sair do zero absoluto para escrever programas em Python, usar Git, se virar no terminal e consultar dados em SQL. Python é a língua franca da IA, e tudo o que vem depois assume que você sabe o básico dela. Não tente dominar tudo aqui, tente ficar confortável.

### 1. Automate the Boring Stuff

É o livro gratuito do Al Sweigart que ensina Python resolvendo problemas reais e chatos: renomear arquivos em massa, ler planilhas, raspar páginas, enviar e-mails. Eu começo por ele porque a primeira vitória precisa vir rápido, e automatizar uma tarefa sua de verdade dá uma motivação que nenhum exercício abstrato dá.

Na prática: leia os capítulos iniciais e escolha uma tarefa repetitiva da sua rotina para automatizar com o que aprendeu. Se o script economizar dez minutos seus, você entendeu o ponto.

Link: [automatetheboringstuff.com](https://automatetheboringstuff.com/)

### 2. CS50 Python (Harvard)

Depois da vitória rápida, vem a base sólida. O CS50P é o curso de Python de Harvard, gratuito, com aulas muito bem produzidas e conjuntos de problemas que corrigem automaticamente. Ele cobre funções, variáveis, condicionais, loops, exceções, testes, arquivos e orientação a objetos com um rigor que o primeiro recurso não tem.

Na prática: faça os problem sets sem copiar solução pronta. É aqui que você aprende a pensar como programador, e essa habilidade sustenta todo o resto do roteiro.

Link: [cs50.harvard.edu/python](https://cs50.harvard.edu/python/)

### 3. freeCodeCamp

O freeCodeCamp é uma plataforma gratuita com certificações inteiras de programação, e o que eu quero que você pegue aqui é a parte de computação científica com Python e, se sobrar fôlego, um pouco de JavaScript. Mais tarde, quando você for colocar uma interface na frente do seu agente, saber o mínimo de web vai fazer diferença.

Na prática: complete a certificação de Scientific Computing with Python e publique os projetos. Eles já entram no seu GitHub como prova de constância.

Link: [freecodecamp.org](https://www.freecodecamp.org/)

### 4. Learn Git Branching

Git é a ferramenta que você vai usar todos os dias, e a maioria das pessoas aprende só o básico e vive com medo de quebrar o repositório. Esse site ensina branches, merges e rebase de forma visual e interativa, como um jogo. Em uma tarde você entende o que muita gente não entende em anos.

Na prática: termine os níveis principais e, a partir daqui, todo projeto seu nasce em um repositório Git, com commits pequenos e mensagens claras.

Link: [learngitbranching.js.org](https://learngitbranching.js.org/)

### 5. The Missing Semester (MIT)

O MIT percebeu que os alunos saíam da faculdade sem saber usar as ferramentas do dia a dia: terminal, shell, editores, depuração, automação. Esse curso curto cobre exatamente esse buraco. Quem trabalha com IA vive no terminal, instalando biblioteca, rodando script e lendo log, então esse conhecimento paga o investimento rápido.

Na prática: assista às aulas de shell e ferramentas e configure o seu ambiente de verdade, com os atalhos e o editor que você vai usar daqui para frente.

Link: [missing.csail.mit.edu](https://missing.csail.mit.edu/)

### 6. SQLBolt

Dados moram em bancos relacionais, e SQL é a língua para falar com eles. O SQLBolt ensina SQL com lições interativas direto no navegador, do SELECT básico até joins e agregações. É curto, direto e suficiente para você parar de ter medo de banco de dados.

Na prática: faça todas as lições e depois crie um banco pequeno seu, com duas ou três tabelas, e escreva consultas que respondam perguntas reais sobre esses dados.

Link: [sqlbolt.com](https://sqlbolt.com/)

### 7. Select Star SQL

Esse é um livro interativo gratuito que ensina SQL pensando em análise de dados, com um conjunto de dados real para explorar. Ele fecha a Parte 1 porque junta as duas pontas: você programa em Python e sabe extrair e analisar dados, que é a matéria-prima de qualquer modelo.

Na prática: termine os capítulos e escreva uma análise curta, com consultas e conclusões, em um repositório público. É o seu primeiro artefato de dados.

Link: [selectstarsql.com](https://selectstarsql.com/)

**Projeto da Parte 1:** construa uma ferramenta de linha de comando em Python que automatize algo real da sua rotina, salve os dados em um banco SQLite, gere um relatório simples a partir de consultas SQL e publique tudo no GitHub com um README decente. Se você consegue fazer isso sem seguir tutorial passo a passo, está pronto para a Parte 2.

## Parte 2 - Fundamentos de IA

Agora que você programa, é hora de entender o que IA realmente é por baixo do marketing. Esta parte vai do conceito mais leve até cursos universitários de verdade. Você não precisa virar pesquisador, mas precisa saber o que é um modelo, como ele aprende, por que ele erra e como medir se ele está bom. Sem isso, todo o resto vira tentativa e erro.

### 8. Elements of AI

É o curso introdutório criado na Finlândia para explicar IA para qualquer pessoa, sem matemática pesada. Ele coloca o vocabulário no lugar: o que é aprendizado de máquina, redes neurais, processamento de linguagem e as implicações éticas. Eu coloco ele primeiro porque entender o mapa antes de entrar no território economiza muita confusão.

Na prática: faça o curso inteiro em poucos dias e anote os termos que você ainda não saberia explicar para outra pessoa. Esses termos são a sua lista de estudo da parte inteira.

Link: [elementsofai.com](https://www.elementsofai.com/)

### 9. Machine Learning Crash Course (Google)

O curso relâmpago do Google ensina os conceitos centrais de machine learning com vídeos curtos e exercícios em código: regressão, classificação, redes neurais, overfitting, regularização. É denso, mas muito bem organizado, e usa TensorFlow nos exemplos.

Na prática: rode todos os exercícios e, em cada um, mude um parâmetro para ver o que acontece com o resultado. Entender o efeito de cada botão vale mais do que decorar a definição.

Link: [developers.google.com/machine-learning/crash-course](https://developers.google.com/machine-learning/crash-course)

### 10. Neural Networks (3Blue1Brown)

A série do 3Blue1Brown sobre redes neurais é, para mim, a melhor explicação visual que existe. Em poucos vídeos você enxerga o que pesos, vieses, ativações e backpropagation realmente fazem, com animações que fazem o conceito clicar. Depois dela, fórmula nenhuma assusta tanto.

Na prática: assista à série inteira e depois tente explicar, com as suas palavras e um desenho, como uma rede aprende. Se você consegue ensinar, você aprendeu.

Link: [3blue1brown.com/topics/neural-networks](https://www.3blue1brown.com/topics/neural-networks)

### 11. ML for Beginners (Microsoft)

É um currículo completo e gratuito da Microsoft, com 12 semanas de aulas e projetos em Python usando scikit-learn. Ele cobre regressão, classificação, clustering, NLP clássico e séries temporais, sempre com código rodando. É o momento de sair da teoria e treinar modelos de verdade, mesmo que simples.

Na prática: escolha dois projetos do currículo, um de classificação e um de regressão, e refaça com um conjunto de dados que te interesse. Modelo com dado seu ensina o dobro.

Link: [github.com/microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners)

### 12. AI for Beginners (Microsoft)

O curso irmão do anterior, também da Microsoft, foca em redes neurais e deep learning: perceptrons, CNNs, RNNs, transformers e até uma introdução a modelos generativos. Ele faz a ponte entre o machine learning clássico e o mundo dos modelos grandes que vem na Parte 3.

Na prática: implemente uma rede neural pequena do zero em um notebook, sem framework, só com NumPy. Sofrer um pouco aqui faz o PyTorch parecer mágica depois, e mágica que você entende.

Link: [github.com/microsoft/AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners)

### 13. Kaggle Learn

O Kaggle tem microcursos gratuitos e diretos ao ponto: Python, pandas, visualização, machine learning, deep learning, SQL. Cada um dura poucas horas e já vem com exercícios no próprio ambiente. Eu uso como reforço cirúrgico: travou em pandas, faz o microcurso de pandas.

Na prática: complete os microcursos de pandas e de introdução a machine learning e participe de uma competição simples, nem que seja só para enviar uma primeira previsão e ver seu nome no ranking.

Link: [kaggle.com/learn](https://www.kaggle.com/learn)

### 14. Practical Deep Learning (fast.ai)

O curso do fast.ai, do Jeremy Howard, inverte a ordem tradicional: você treina modelos de verdade na primeira aula e só depois desce para a teoria. É a filosofia de aprender fazendo, que combina muito com quem quer construir produto. Você vai sair dele com classificadores de imagem, texto e tabular funcionando.

Na prática: siga o curso treinando junto, no seu ritmo, e no fim publique um modelo seu com uma interface simples. Ver o modelo respondendo no navegador muda a sua relação com a área.

Link: [course.fast.ai](https://course.fast.ai/)

### 15. Deep Learning 6.S191 (MIT)

É a disciplina introdutória de deep learning do MIT, com aulas gravadas e laboratórios em TensorFlow. Ela organiza o que você já viu de forma solta: redes convolucionais, recorrentes, transformers, modelos generativos e aprendizado por reforço, com o rigor de uma universidade de ponta e sem custo.

Na prática: assista às aulas e faça os laboratórios. Preste atenção especial na aula de transformers, porque ela é a porta de entrada da Parte 3.

Link: [introtodeeplearning.com](https://introtodeeplearning.com/)

### 16. CS229 (Stanford)

O CS229 é o curso clássico de machine learning de Stanford, do Andrew Ng e equipe, com aulas e notas públicas. Ele é o mais matemático desta parte e fecha o ciclo: regressão, SVM, kernels, redes neurais, aprendizado não supervisionado e teoria do aprendizado. Nem todo mundo precisa dele inteiro, mas quem faz sai com uma base que poucos têm.

Na prática: estude as notas dos tópicos que você mais usa e resolva alguns exercícios. Se a matemática travar, volte um recurso e reforce, sem vergonha nenhuma.

Link: [cs229.stanford.edu](https://cs229.stanford.edu/)

**Projeto da Parte 2:** pegue um conjunto de dados público que te interesse, treine um modelo de classificação ou regressão, avalie com métricas honestas, documente onde ele erra e publique o notebook com as conclusões. O objetivo não é o melhor modelo do mundo, é você saber explicar por que ele funciona e onde ele falha.

## Parte 3 - Modelos de linguagem

Aqui mora o coração da IA atual. Nesta parte você entende como os LLMs funcionam por dentro: tokenização, atenção, transformers, treinamento e fine-tuning. Eu insisto nisso porque quem só chama API sem entender o modelo fica refém dele. Quem entende, constrói melhor, gasta menos e depura em minutos o que outros levam dias.

### 17. LLM Course (Hugging Face)

O curso de LLMs da Hugging Face ensina a usar a biblioteca Transformers, tokenizers, datasets e o ecossistema inteiro da plataforma, com notebooks prontos para rodar. É a melhor porta de entrada prática para trabalhar com modelos abertos, que você baixa, roda e adapta sem depender de ninguém.

Na prática: faça os capítulos principais rodando cada notebook e, no fim, carregue um modelo pequeno na sua máquina e gere texto com ele localmente. Esse momento muda o jogo.

Link: [huggingface.co/learn/llm-course](https://huggingface.co/learn/llm-course)

### 18. The Illustrated Transformer (Jay Alammar)

Esse artigo ilustrado do Jay Alammar explica a arquitetura Transformer com desenhos, passo a passo: embeddings, atenção, multi-head, codificador e decodificador. É a leitura que eu indico para todo mundo que quer entender, de verdade, a peça que sustenta GPT, Claude e praticamente todo modelo moderno.

Na prática: leia devagar, com papel do lado, e desenhe o fluxo de uma frase passando pela arquitetura. Depois leia de novo. Na segunda leitura tudo encaixa.

Link: [jalammar.github.io/illustrated-transformer](https://jalammar.github.io/illustrated-transformer/)

### 19. Neural Networks: Zero to Hero (Karpathy)

A série do Andrej Karpathy constrói redes neurais do zero, em vídeo e código: micrograd, makemore, um GPT pequeno, tokenizador BPE. É, na minha opinião, o melhor material que existe para quem quer entender LLM por dentro, porque nada é caixa-preta, cada linha é escrita na sua frente.

Na prática: digite o código junto, sem copiar e colar. É mais lento e é exatamente por isso que funciona. No fim, treine o seu mini GPT com um texto que você escolher.

Link: [karpathy.ai/zero-to-hero.html](https://karpathy.ai/zero-to-hero.html)

### 20. LLMs from Scratch (Raschka)

O livro e repositório do Sebastian Raschka implementam um LLM completo em PyTorch, capítulo a capítulo: tokenização, atenção, arquitetura GPT, pré-treinamento, fine-tuning para classificação e para instruções. É o complemento em texto e código da série do Karpathy, com mais profundidade de engenharia.

Na prática: siga os capítulos implementando cada peça e compare com o que você fez no recurso anterior. Duas implementações do mesmo conceito fixam o aprendizado de um jeito que uma só não fixa.

Link: [github.com/rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch)

### 21. Smol Course (Hugging Face)

O Smol Course ensina a alinhar e fazer fine-tuning de modelos pequenos, que rodam em hardware comum, sem GPU de datacenter. Você aprende instruction tuning, avaliação, alinhamento por preferência e até modelos de visão e linguagem, sempre com as mãos no código.

Na prática: pegue um modelo pequeno, faça fine-tuning com um conjunto de dados simples do seu interesse e avalie antes e depois. Medir a melhora é a parte que separa experimento de engenharia.

Link: [github.com/huggingface/smol-course](https://github.com/huggingface/smol-course)

### 22. CS224N (Stanford)

É a disciplina de processamento de linguagem natural com deep learning de Stanford, com aulas e trabalhos públicos. Ela aprofunda embeddings, RNNs, transformers, pré-treinamento e os tópicos que sustentam os LLMs, com o rigor acadêmico que os cursos práticos não têm.

Na prática: assista às aulas dos temas centrais e faça pelo menos um dos trabalhos. Você vai sair lendo artigo técnico de IA sem medo, e isso vale ouro na carreira.

Link: [web.stanford.edu/class/cs224n](https://web.stanford.edu/class/cs224n/)

### 23. CS336 (Stanford)

O CS336, Language Modeling from Scratch, é a disciplina de Stanford que constrói um modelo de linguagem inteiro do zero: dados, tokenização, arquitetura, treinamento em escala, sistemas e alinhamento. É pesado, exige GPU para os trabalhos completos e fecha esta parte como o teto do que dá para aprender de graça.

Na prática: acompanhe as aulas e faça os trabalhos na escala que o seu hardware permitir, mesmo que menor. Entender o pipeline completo muda como você enxerga qualquer modelo que usar depois.

Link: [cs336.stanford.edu](https://cs336.stanford.edu/)

**Projeto da Parte 3:** treine ou faça fine-tuning de um modelo pequeno com dados seus, avalie com exemplos reais antes e depois, e escreva um texto curto explicando o que mudou e por quê. Se você consegue explicar tokenização, atenção e fine-tuning para um amigo sem usar jargão, a parte cumpriu o papel.

## Parte 4 - Construa

Entender modelo é metade do caminho. A outra metade é construir aplicação de verdade em cima dele: prompt bem feito, chamada de API, ferramenta, RAG, avaliação e uma API sua servindo tudo isso. Esta parte é onde você vira desenvolvedor de IA, e não só estudioso de IA.

### 24. Prompt Engineering Guide

É o guia aberto mais completo sobre engenharia de prompt: técnicas, exemplos, RAG, agentes, ataques e defesas, tudo organizado e atualizado pela comunidade. Eu começo a parte por ele porque prompt é a interface com o modelo, e quem escreve prompt mal culpa o modelo pelo próprio erro.

Na prática: estude as técnicas principais e monte um arquivo pessoal de prompts testados, com o que funcionou e o que não funcionou. Esse arquivo vira ferramenta de trabalho.

Link: [promptingguide.ai](https://www.promptingguide.ai/)

### 25. Interactive Prompt Tutorial (Anthropic)

O tutorial interativo da Anthropic ensina prompt na prática, com exercícios capítulo a capítulo: estrutura, clareza, papéis, separação de dados e instruções, raciocínio passo a passo e exemplos. É curto, direto e feito por quem constrói o Claude, então as técnicas são as que funcionam de verdade.

Na prática: faça todos os exercícios escrevendo os prompts você mesmo, sem olhar a resposta antes. Errar aqui é barato e ensina rápido.

Link: [github.com/anthropics/prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial)

### 26. Anthropic Courses

É a coleção oficial de cursos da Anthropic no GitHub: fundamentos da API, prompt engineering, prompting no mundo real, avaliação de prompts e uso de ferramentas. O curso de avaliação, em especial, é o que separa quem brinca com IA de quem entrega IA em produção, porque medir qualidade é o trabalho.

Na prática: faça o curso de fundamentos da API e o de avaliações. Monte um conjunto pequeno de casos de teste para um prompt seu e meça a taxa de acerto antes de mexer em qualquer coisa.

Link: [github.com/anthropics/courses](https://github.com/anthropics/courses)

### 27. Courses for Developers (DeepLearning.AI)

A DeepLearning.AI, do Andrew Ng, tem cursos curtos e gratuitos feitos com as empresas que constroem as ferramentas: LangChain, RAG, agentes, fine-tuning, avaliação. Cada um dura uma ou duas horas e já vem com notebook rodando. É o melhor jeito de aprender uma tecnologia nova sem compromisso longo.

Na prática: escolha os cursos de RAG e de agentes primeiro, rode os notebooks e depois reimplemente a ideia central com os seus dados. Copiar o exemplo é o começo, adaptar é o aprendizado.

Link: [deeplearning.ai/short-courses](https://www.deeplearning.ai/short-courses/)

### 28. Claude Cookbooks

Os cookbooks da Anthropic são receitas de código prontas para tarefas reais com o Claude: classificação, extração, RAG, uso de ferramentas, visão, avaliações. Quando você travar em como implementar alguma coisa, provavelmente já existe uma receita aqui para adaptar.

Na prática: pegue duas receitas que resolvam problemas parecidos com os seus, rode, entenda cada trecho e adapte para o seu caso. Receita boa é ponto de partida, não produto final.

Link: [github.com/anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks)

### 29. OpenAI Academy

A academia da OpenAI reúne cursos e guias gratuitos sobre como construir com os modelos e as APIs da empresa, do básico ao uso avançado. Vale conhecer mesmo que você prefira outro provedor, porque os padrões de API, ferramentas e boas práticas se repetem em todo o ecossistema.

Na prática: faça a trilha de desenvolvedores e compare as abordagens com as da Anthropic. Saber trocar de provedor sem reescrever tudo é uma habilidade que o mercado paga bem.

Link: [academy.openai.com](https://academy.openai.com/)

### 30. Generative AI for Beginners (Microsoft)

É o currículo da Microsoft sobre IA generativa para quem está começando a construir: prompts, geração de texto e imagem, RAG, agentes, segurança e custo, com aulas em texto e código em Python e TypeScript. Ele amarra bem os conceitos desta parte em uma sequência única.

Na prática: siga as lições de RAG e de agentes construindo junto, e anote as decisões de arquitetura. Daqui a pouco, na Parte 5, você vai precisar exatamente disso.

Link: [github.com/microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners)

### 31. Open-Source AI Cookbook (Hugging Face)

O cookbook aberto da Hugging Face traz dezenas de notebooks com modelos e ferramentas livres: RAG, fine-tuning, agentes, avaliação, inferência. Ele é o contraponto importante desta parte, porque nem tudo precisa ser API paga de terceiro, e saber rodar modelo aberto te dá liberdade e controle de custo.

Na prática: escolha um notebook de RAG com modelo aberto e rode de ponta a ponta. Compare qualidade e custo com a versão via API que você fez antes.

Link: [huggingface.co/learn/cookbook](https://huggingface.co/learn/cookbook)

### 32. FastAPI Tutorial

FastAPI é o framework que eu uso para servir IA em Python: rápido, tipado e com documentação automática. O tutorial oficial ensina do zero até autenticação e deploy, e fecha esta parte porque aplicação de IA sem API é só notebook bonito. É a API que conecta o seu modelo ao mundo.

Na prática: construa uma API que recebe uma pergunta, chama um modelo ou um RAG seu e devolve a resposta estruturada. Documentação automática ligada, testes básicos escritos, repositório público.

Link: [fastapi.tiangolo.com/tutorial](https://fastapi.tiangolo.com/tutorial/)

**Projeto da Parte 4:** construa uma aplicação completa de perguntas e respostas sobre um conjunto de documentos seus, com RAG, prompt versionado, conjunto de avaliação com casos reais e uma API FastAPI servindo tudo. Se outra pessoa consegue usar sem você do lado explicando, você construiu produto, não demo.

## Parte 5 - Agentes

Agente é o modelo com ferramentas, memória e um laço de decisão: ele planeja, age, observa o resultado e corrige a rota. É a parte mais empolgante do roteiro e também a que mais exige base, porque agente mal desenhado gasta dinheiro, entra em loop e faz besteira com confiança. Aqui você aprende a construir agente do jeito certo, começando simples.

### 33. Building Effective Agents (Anthropic)

Esse artigo da Anthropic é a leitura mais importante sobre agentes que eu conheço. Ele separa workflows de agentes de verdade, mostra os padrões que funcionam em produção e defende começar simples, sem framework pesado. Eu coloco ele primeiro para você não cair na armadilha de montar uma arquitetura gigante para um problema pequeno.

Na prática: leia o artigo inteiro e, para cada padrão, pense em um caso seu onde ele se aplica. Depois escolha o padrão mais simples que resolve o seu problema e construa só ele.

Link: [anthropic.com/research/building-effective-agents](https://www.anthropic.com/research/building-effective-agents)

### 34. Hugging Face Agents Course

O curso de agentes da Hugging Face ensina a construir agentes com ferramentas abertas, como smolagents, LlamaIndex e LangGraph, com exercícios e até certificação gratuita. Ele é prático do começo ao fim e mostra o lado aberto do ecossistema, sem depender de um único provedor.

Na prática: faça as unidades principais e entregue o agente final do curso. Depois troque o modelo por um aberto rodando local e compare o comportamento.

Link: [huggingface.co/learn/agents-course](https://huggingface.co/learn/agents-course)

### 35. OpenAI Agents SDK

O SDK de agentes da OpenAI é uma biblioteca leve para construir agentes com ferramentas, handoffs entre agentes, guardrails e rastreamento embutido. Ele mostra como um provedor grande enxerga a arquitetura de agentes, e os conceitos valem mesmo fora do ecossistema deles.

Na prática: construa um agente com duas ou três ferramentas reais, como busca e consulta a um banco seu, e observe os rastros de execução para entender cada decisão que ele toma.

Link: [openai.github.io/openai-agents-python](https://openai.github.io/openai-agents-python/)

### 36. LangGraph Academy

O curso oficial da LangChain sobre LangGraph ensina a modelar agentes como grafos de estado, com memória, persistência, streaming e intervenção humana no meio do fluxo. É o recurso que eu indico quando o agente precisa ser confiável, porque grafo explícito é mais fácil de depurar do que laço mágico.

Na prática: faça o curso de introdução inteiro, rodando cada módulo, e reconstrua o agente do recurso anterior como grafo. Compare onde cada abordagem brilha e onde ela atrapalha.

Link: [academy.langchain.com/courses/intro-to-langgraph](https://academy.langchain.com/courses/intro-to-langgraph)

### 37. Model Context Protocol (MCP)

O MCP é o protocolo aberto, criado pela Anthropic e adotado pelo ecossistema inteiro, que padroniza como agentes se conectam a ferramentas e dados. Em vez de cada integração ser um código único, você escreve um servidor MCP e qualquer cliente compatível usa. É o USB-C dos agentes, e saber construir servidor MCP virou habilidade central.

Na prática: construa um servidor MCP pequeno que exponha uma ferramenta sua, como consultar um banco ou ler arquivos de um projeto, e conecte ele a um cliente real.

Link: [modelcontextprotocol.io](https://modelcontextprotocol.io/)

### 38. CrewAI

O CrewAI é um framework para orquestrar equipes de agentes com papéis, tarefas e processos definidos, como uma equipe de trabalho. Ele é popular porque a metáfora é intuitiva e você monta um fluxo multiagente rápido. Use com critério: equipe de agentes só vale quando a tarefa realmente se divide bem.

Na prática: monte uma equipe pequena, com dois ou três agentes e papéis claros, para uma tarefa real, como pesquisar e resumir um tema. Meça custo e qualidade contra um agente único fazendo tudo.

Link: [docs.crewai.com](https://docs.crewai.com/)

### 39. AutoGen (Microsoft)

O AutoGen, da Microsoft, é um framework de agentes que conversam entre si para resolver tarefas, com suporte a código executável e intervenção humana. Ele fecha a parte mostrando outra filosofia de multiagente, mais conversacional, e ajuda você a formar opinião própria em vez de seguir a moda.

Na prática: reproduza um exemplo de dois agentes colaborando, um escrevendo código e outro revisando, e observe onde a conversa ajuda e onde ela só gasta tokens.

Link: [microsoft.github.io/autogen](https://microsoft.github.io/autogen/)

**Projeto da Parte 5:** construa um agente que resolve um problema real seu de ponta a ponta, com ferramentas de verdade, limite de passos, registro de cada decisão e um ponto de aprovação humana antes de qualquer ação destrutiva. Se ele falhar, que falhe de forma visível e segura, nunca silenciosa.

## Parte 6 - Coloque no ar

Projeto que só roda na sua máquina não existe para o mundo. Esta parte cobre o caminho entre o notebook e o usuário real: empacotar com Docker, publicar uma interface, automatizar testes e deploy, observar o comportamento em produção e proteger a aplicação dos ataques específicos de IA. É a parte que transforma estudo em produto e produto em carreira.

### 40. Docker - Get Started

Docker empacota a sua aplicação com tudo o que ela precisa para rodar igual em qualquer lugar. O guia oficial de primeiros passos ensina imagem, contêiner, volumes e redes com exemplos práticos. Quem entrega IA sem Docker vive o clássico funciona na minha máquina, e esse clássico não paga conta.

Na prática: empacote a API que você construiu na Parte 4 em uma imagem Docker e rode ela do zero em um ambiente limpo. Se subir com um comando só, você fez certo.

Link: [docs.docker.com/get-started](https://docs.docker.com/get-started/)

### 41. Gradio e Hugging Face Spaces

O Gradio cria interfaces web para modelos e agentes com poucas linhas de Python, e o Hugging Face Spaces hospeda essas interfaces de graça. É o caminho mais rápido entre o seu agente e um link que você manda para qualquer pessoa testar. Demo pública muda conversa de emprego e de cliente.

Na prática: coloque uma interface Gradio na frente do seu agente da Parte 5 e publique em um Space. Mande o link para alguém e observe onde a pessoa trava, sem ajudar.

Link: [gradio.app](https://www.gradio.app/) e [huggingface.co/spaces](https://huggingface.co/spaces)

### 42. GitHub Actions

GitHub Actions automatiza testes, verificações e deploy a cada push. Para aplicação de IA, isso significa rodar a sua suíte de avaliação automaticamente e só publicar se a qualidade não cair. É assim que se evita o agente que piora em silêncio a cada mudança de prompt.

Na prática: crie um workflow que roda os testes e um conjunto pequeno de avaliações do seu projeto a cada push, e bloqueie o merge se algo quebrar.

Link: [docs.github.com/en/actions](https://docs.github.com/en/actions)

### 43. Vercel Docs

A Vercel é onde eu publico boa parte do que construo, e a documentação oficial cobre deploy, domínios, variáveis de ambiente, funções serverless e observabilidade. Quando o seu agente ganhar uma interface web de verdade, em Next.js ou similar, é aqui que ela vai morar com deploy a cada commit.

Na prática: publique uma página simples que consome a sua API de IA, com domínio próprio se puder, e configure as variáveis de ambiente sem deixar nenhuma chave no código.

Link: [vercel.com/docs](https://vercel.com/docs)

### 44. LangSmith (observabilidade e avaliações)

LangSmith é a plataforma de observabilidade e avaliação da LangChain: cada execução do agente vira um rastro que você inspeciona passo a passo, e conjuntos de avaliação medem qualidade ao longo do tempo. Sem observabilidade, depurar agente em produção é adivinhação, e adivinhação sai caro.

Na prática: conecte o seu agente, rode casos reais, inspecione os rastros e monte um conjunto de avaliação com os erros que você encontrar. Corrija um erro por vez e meça de novo.

Link: [docs.smith.langchain.com](https://docs.smith.langchain.com/)

### 45. OWASP Top 10 for LLM Applications

A OWASP mantém a lista dos dez riscos mais críticos em aplicações com LLM: injeção de prompt, vazamento de dados, agência excessiva, tratamento inseguro de saída e outros. Quem coloca agente no ar sem conhecer essa lista está entregando uma porta aberta, porque modelo de linguagem aceita instrução de qualquer texto que lê.

Na prática: leia a lista inteira e audite o seu próprio projeto contra cada item. Escreva o que você fez para mitigar cada risco, mesmo que a resposta seja ainda nada, com um plano.

Link: [genai.owasp.org/llm-top-10](https://genai.owasp.org/llm-top-10/)

**Projeto da Parte 6:** pegue o agente da Parte 5 e coloque ele no ar de verdade, com Docker, interface pública, deploy automatizado, rastros de execução, conjunto de avaliação rodando no CI e uma auditoria de segurança escrita. Um link público funcionando vale mais do que dez certificados.

## Parte 7 - Imagens, voz e mais

IA não é só texto. Esta última parte abre o leque: geração de imagem, visão computacional, transcrição, síntese de voz e conversa falada em tempo real. Você não precisa dominar tudo, precisa saber o que existe, quando usar e como conectar essas peças aos agentes que já sabe construir. É aqui que os projetos ficam realmente interessantes.

### 46. Hugging Face Diffusion Models Course

O curso de modelos de difusão da Hugging Face ensina a teoria e a prática de gerar imagem e áudio com a biblioteca Diffusers, incluindo fine-tuning e pipelines personalizados. É a base para entender como Stable Diffusion e companhia funcionam por dentro, em vez de só apertar botão em interface pronta.

Na prática: gere imagens com um pipeline pronto, depois ajuste parâmetros como guidance e passos observando o efeito, e por fim faça um fine-tuning pequeno com imagens suas.

Link: [huggingface.co/learn/diffusion-course](https://huggingface.co/learn/diffusion-course)

### 47. ComfyUI

O ComfyUI é a interface em nós para montar fluxos de geração de imagem, muito usada por quem trabalha sério com difusão. Cada etapa vira um bloco que você conecta, o que dá um controle que interface simples não dá. Para agente que gera imagem como parte do trabalho, saber montar fluxo aqui é diferencial.

Na prática: instale, reproduza um fluxo básico de texto para imagem e depois monte um fluxo seu, com refinamento e upscale, salvando o arquivo do workflow no seu repositório.

Link: [github.com/comfyanonymous/ComfyUI](https://github.com/comfyanonymous/ComfyUI)

### 48. Whisper (OpenAI)

O Whisper é o modelo aberto da OpenAI para transcrição de áudio, com qualidade excelente em português e dezenas de outros idiomas. Ele é a peça que transforma voz em texto para o seu agente entender, e roda local, sem custo por minuto.

Na prática: transcreva um áudio real seu, como uma reunião ou um áudio de WhatsApp, e ligue a transcrição em um fluxo que resume e extrai tarefas automaticamente.

Link: [github.com/openai/whisper](https://github.com/openai/whisper)

### 49. Coqui TTS

O Coqui TTS é uma biblioteca aberta de síntese de voz, com modelos que falam vários idiomas e até clonagem de voz a partir de poucos segundos de áudio. É o outro lado da conversa: o seu agente respondendo falando, rodando na sua infraestrutura.

Na prática: gere a voz de uma resposta do seu agente e avalie naturalidade, latência e custo. Depois junte com o Whisper e monte o ciclo completo de ouvir, pensar e falar.

Link: [github.com/coqui-ai/TTS](https://github.com/coqui-ai/TTS)

### 50. Hugging Face Computer Vision Course

O curso comunitário de visão computacional da Hugging Face cobre classificação, detecção de objetos, segmentação, Vision Transformers e modelos multimodais, com notebooks práticos. É o mapa completo para quando o seu agente precisa enxergar: ler documento, analisar foto, inspecionar produto.

Na prática: construa um classificador ou detector pequeno com imagens de um tema seu e publique a demo. Visão aplicada a problema real impressiona mais do que qualquer discurso.

Link: [huggingface.co/learn/computer-vision-course](https://huggingface.co/learn/computer-vision-course)

### 51. OpenAI Realtime API (voz)

A Realtime API da OpenAI permite conversa por voz com o modelo em tempo real, com baixa latência, interrupção natural e chamada de ferramentas no meio da fala. É o fechamento perfeito do roteiro: o agente que você aprendeu a construir, agora conversando como gente, ouvindo e respondendo na hora.

Na prática: monte um assistente de voz simples que responde perguntas e chama uma ferramenta sua durante a conversa. Preste atenção na latência e em como lidar com interrupção, porque é isso que separa demo de produto.

Link: [platform.openai.com/docs/guides/realtime](https://platform.openai.com/docs/guides/realtime)

**Projeto da Parte 7:** junte tudo em um assistente multimodal seu: ele ouve com Whisper ou Realtime, pensa com o agente que você construiu, enxerga uma imagem quando precisar, gera uma imagem de volta e responde falando. Publique, mostre para o mundo e comece a próxima versão a partir do que as pessoas pedirem.

Se você chegou até aqui fazendo os projetos, e não só lendo, você não é mais alguém que usa IA. Você é alguém que constrói com IA, do código ao deploy, do modelo ao agente. Agora é pegar esse repertório, escolher um problema real que vale dinheiro ou tempo para alguém e construir a próxima coisa. É assim que eu faço, e é assim que esse roteiro continua: com você construindo.
