---
title: "IA uncensored grátis no celular: máquina virtual gratuita, llama.cpp e Telegram"
excerpt: 'Um tutorial de Yuri Queiroz mostra como montar um agente de IA uncensored acessível pelo celular, 24 horas, sem cartão e sem GPU: Studio CPU gratuito na Lightning AI, Qwen4-35B-A3B Uncensored rodando com llama.cpp no disco local e um bot do Telegram dentro da própria máquina virtual.'
image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop"
tags: ["IA", "Agentes", "Open Source"]
date: "2026-12-21T20:12:08-03:00"
---

![Corredor de servidores em um datacenter, foto do Unsplash](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop)

Rodar um modelo de linguagem grande sem pagar API, sem GPU e sem cartão de crédito parece improvável, mas é exatamente o que o tutorial de **Yuri Queiroz** demonstra: uma máquina virtual gratuita, um modelo uncensored quantizado rodando só em CPU e um bot do Telegram como interface no celular. Todo o processo de pesquisa, teste e configuração foi feito pelo Muse, com o autor aprovando as etapas e criando o bot.

Os números citados neste artigo são os medidos e relatados pelo próprio autor durante a montagem. Eles servem como referência do que foi obtido naquele ambiente específico, não como garantia para qualquer conta ou máquina.

## A máquina: Lightning AI

A base do setup é a [Lightning AI](https://platform.lightning.ai). O autor criou a conta e pegou o Studio CPU gratuito, com 4 vCPUs e 15 GB de RAM, sem precisar cadastrar cartão. O Muse fez o login junto com ele, criou o Studio e mediu o ambiente direto no terminal.

É essa máquina virtual que hospeda tudo: o modelo, o servidor de inferência e o bot. Nada roda no celular além do próprio Telegram.

## O modelo: Qwen4-35B-A3B Uncensored

O modelo escolhido foi o **Qwen4-35B-A3B Uncensored**, na versão da AtomicChat publicada no Hugging Face, na quantização AD-IQ2_XS com Repair LoRA. Outra versão, de Anik Jha, também foi testada, mas a da AtomicChat venceu nos testes do autor: carregou em cerca de 20 segundos, sem uso de swap, entregando código completo e correto.

A quantização agressiva é o que torna viável rodar um modelo dessa classe em uma máquina só com CPU e 15 GB de RAM.

## O motor: llama.cpp e o pulo do gato do disco local

A inferência roda com o [llama.cpp](https://github.com/ggml-org/llama.cpp) compilado na própria máquina, com o `llama-server` servindo o modelo em CPU pura, contexto de 32K e KV cache em q8.

O detalhe que fez a diferença foi onde os arquivos do modelo ficam. Com os arquivos no disco de rede, a velocidade medida foi de apenas 0,65 token por segundo. Movendo o modelo para o disco local da máquina, o mesmo setup saltou para cerca de 3 tokens por segundo, sem GPU e sem API paga.

Para quem for replicar, essa é a lição mais importante do tutorial: em máquinas virtuais gratuitas, o disco de rede pode ser o gargalo silencioso da inferência.

## Acesso pelo celular: bot do Telegram

A interface é um bot do Telegram rodando dentro da própria máquina virtual, falando direto com o modelo em localhost. O autor abre o Telegram no celular e conversa com o modelo como em qualquer chat. Há ainda o comando `/pensar`, que ativa o raciocínio voltado para código.

O bot é travado no chat id do dono, para que ninguém mais consiga usar a máquina.

## Hibernação e custo zero

A máquina gratuita hiberna depois de 10 minutos ociosa. Em vez de lutar contra isso, o setup abraça o comportamento: quando o autor quer usar, acorda a máquina e um script sobe o modelo e o bot em segundos. O resultado é disponibilidade prática o dia todo, sem custo com servidor ligado à toa.

## O prompt pronto para montar o seu

O autor deixou o prompt exato usado para o Muse montar tudo. A proposta é colar no Muse e deixar ele pesquisar, testar, medir e configurar, chamando o usuário só para login ou decisão:

```text
Configure tudo sozinho. Só me chame pra login ou decisão:
1. Entra na Lightning AI (platform.lightning.ai) com minha conta Google e cria um Studio na máquina Default CPU Free.
2. Compila o llama.cpp mais recente.
3. Baixa o Qwen4-35B-A3B Uncensored AD-IQ2_XS + Repair LoRA do Hugging Face (AtomicChat) pro disco local da máquina — nunca pro disco de rede.
4. Sobe o llama-server só em CPU, contexto 32k, KV cache q8 e testa velocidade real.
5. Cria um bot no Telegram comigo pelo @BotFather e roda ele direto no Studio falando com o modelo em localhost.
6. Deixa script pra subir modelo + bot de novo depois de hibernar/reiniciar e trava só no meu chat id.
No final me entrega: link do Studio, velocidade medida e como usar pelo celular.
```

## Considerações finais

O tutorial mostra um caminho concreto para ter um agente de IA próprio, sem censura de provedor, sem custo recorrente e acessível de qualquer lugar pelo celular. As contrapartidas são claras: a velocidade é a de uma CPU gratuita, a máquina hiberna e precisa ser acordada, e os limites do plano gratuito podem mudar. Mesmo assim, como prova de conceito e como ferramenta pessoal, o resultado relatado é impressionante.

Créditos do tutorial: **Yuri Queiroz**, que pesquisou, testou e configurou o setup com o Muse, aprovando cada etapa e criando o bot.
