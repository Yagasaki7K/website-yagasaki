---
title: "IA uncensored grátis no celular: máquina virtual gratuita, llama.cpp e Telegram"
excerpt: 'Um tutorial para mostrar como montar um agente de IA uncensored acessível pelo celular, 24 horas, sem cartão e sem GPU: Studio CPU gratuito na Lightning AI, Qwen4-35B-A3B Uncensored rodando com llama.cpp no disco local e um bot do Telegram dentro da própria máquina virtual.'
image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop"
tags: ["IA", "Agentes", "Open Source"]
date: "2026-12-21T20:52:41-03:00"
---

![Corredor de servidores em um datacenter, foto do Unsplash](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80&auto=format&fit=crop)

Eu queria uma IA uncensored rodando de graça, acessível pelo celular, sem cartão e sem GPU. Achei o tutorial do Yuri Queiroz mostrando exatamente esse caminho e resolvi registrar aqui como funciona, porque a montagem é mais simples do que parece: uma máquina virtual gratuita, um modelo quantizado rodando só em CPU e um bot do Telegram como interface.

A ideia central é não depender de API paga. O modelo roda dentro da própria máquina virtual, e eu só converso com ele pelo Telegram, de qualquer lugar. Os números que cito abaixo são os medidos e relatados no tutorial, naquele ambiente específico.

## A máquina: Lightning AI

A base é a [Lightning AI](https://platform.lightning.ai). Eu crio a conta, pego o Studio CPU gratuito, com 4 vCPUs e 15 GB de RAM, e não preciso cadastrar cartão nenhum. É essa máquina que hospeda tudo: o modelo, o servidor de inferência e o bot do Telegram. No celular, só roda o próprio Telegram.

## O modelo: Qwen4-35B-A3B Uncensored

O modelo é o **Qwen4-35B-A3B Uncensored**, na versão da AtomicChat publicada no Hugging Face, quantização AD-IQ2_XS com Repair LoRA. No tutorial, outra versão, de Anik Jha, também foi testada, mas a da AtomicChat se saiu melhor: carregou em cerca de 20 segundos, sem usar swap, e entregou código completo e correto.

É a quantização agressiva que torna isso viável. Sem ela, um modelo dessa classe não caberia em uma máquina só com CPU e 15 GB de RAM.

## O motor: llama.cpp e o pulo do gato do disco local

Quem roda o modelo é o [llama.cpp](https://github.com/ggml-org/llama.cpp), compilado na própria máquina. O `llama-server` serve o modelo em CPU pura, com contexto de 32K e KV cache em q8.

Aqui está o detalhe que mais me chamou atenção: onde os arquivos do modelo ficam muda tudo. Com os arquivos no disco de rede, a velocidade medida foi de apenas 0,65 token por segundo. Movendo o modelo para o disco local da máquina, o mesmo setup saltou para cerca de 3 tokens por segundo, sem GPU e sem API paga.

Se eu fosse resumir o tutorial em uma lição, seria essa: em máquina virtual gratuita, o disco de rede pode ser o gargalo silencioso da inferência.

## Acesso pelo celular: bot do Telegram

A interface é um bot do Telegram rodando dentro da própria máquina virtual, falando direto com o modelo em localhost. Eu abro o Telegram no celular e converso com o modelo como em qualquer chat. Tem até o comando `/pensar`, que ativa o raciocínio voltado para código.

O bot fica travado só no meu chat id, para ninguém mais conseguir usar a máquina.

## Hibernação e custo zero

A máquina gratuita hiberna depois de 10 minutos ociosa. Em vez de lutar contra isso, o setup abraça o comportamento: quando eu quero usar, acordo a máquina e um script sobe o modelo e o bot em segundos. Na prática, tenho o agente disponível o dia todo, sem custo com servidor ligado à toa.

## O prompt pronto para montar o seu

O Yuri deixou no tutorial o prompt exato para o Muse montar tudo sozinho, só chamando para login ou decisão. É colar e deixar ele pesquisar, testar, medir e configurar:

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
