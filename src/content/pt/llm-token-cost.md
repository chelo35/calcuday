---
title: Calculadora de custo de tokens LLM e API – OpenAI, Claude, Gemini, Grok, DeepSeek | CalcuDay
description: Estime a conta mensal de uma API de IA a partir dos tokens por requisição e do volume. Compare preços de GPT, Claude, Gemini e DeepSeek com cache e desconto em lote.
h1: Custo de tokens LLM e API de IA
lead: Descreva uma requisição típica e quantas vezes ela roda. A calculadora precifica exatamente essa carga em 32 modelos atuais da OpenAI, Anthropic, Google, xAI, Mistral, Alibaba, DeepSeek, Amazon e Meta, antes de a fatura chegar.
---
## how | Como usar
1. Escolha o modelo que pretende usar e informe quantos tokens cada requisição envia (instruções, documentos, histórico da conversa) e quantos volta como resposta.
2. Defina as requisições por dia e os dias ativos no mês. Se parte do prompt se repete, informe a fatia que vem do cache; para tarefas sem pressa, escolha a cobrança em lote.
3. Leia os cartões e o gráfico de barras: todos os modelos rodam a mesma carga, então a comparação é justa. A tabela mostra os preços por milhão de tokens usados no cálculo.

## formula | Como o custo é calculado
As empresas cobram entrada e saída separadamente, por milhão de tokens. A entrada lida do cache sai bem mais barata:

```
custo por requisição = (entrada × (1 − fatia em cache) × preço de entrada
                      + entrada × fatia em cache × preço do cache
                      + saída × preço de saída) ÷ 1.000.000
custo mensal         = custo por requisição × requisições por dia × dias
lote / fora de pico  = custo mensal × 0,5
```

Alguns modelos mudam para uma tabela mais cara quando um único prompt passa de certo tamanho: Gemini 3.1 Pro acima de 200 mil tokens e Claude Haiku 5.5 acima de 100 mil. A ferramenta aplica a tabela certa conforme a sua entrada. Todos os preços ficam num único arquivo datado, exibido abaixo dos resultados.

## example | Exemplo: um chatbot de atendimento no Claude Sonnet 5.5
Cada resposta lê **3.000 tokens de entrada** e escreve **800**. Com **2.000 requisições por dia** durante 30 dias, são 60 mil chamadas e **228 milhões de tokens por mês**.

No Claude Sonnet 5.5 (US$ 2 de entrada e US$ 10 de saída por milhão), cada requisição custa US$ 0,014: **US$ 840 por mês**, ou **US$ 14 a cada 1.000 requisições**. A saída é só um quinto dos tokens, mas responde por **57,1% da conta**.

Com metade do prompt em cache, o mês cai para **US$ 669**; com a API em lote, para **US$ 420**. A mesma carga custaria cerca de US$ 1.680 no Opus 5.5 e US$ 42 nos menores modelos (GPT-6 Luna e Claude Haiku 5.5 empatam).

## tips | Dicas para gastar menos
- Comece encurtando a saída: peça respostas curtas e estruturadas. Cada token de saída economizado vale de três a seis de entrada.
- Coloque no início a parte longa e fixa do prompt e mantenha-a idêntica entre chamadas, para que o cache funcione.
- Mande perguntas simples para um modelo pequeno e só as difíceis para o grande; essa divisão costuma cortar o gasto para um terço.

## faq | Perguntas frequentes
### Quantos tokens tem uma palavra em português?
O português costuma gastar um pouco mais de tokens que o inglês, cerca de 1,3 a 1,6 por palavra. Cada empresa usa seu próprio tokenizador; meça algumas requisições reais.

### Tokens de raciocínio são cobrados?
Sim. As quatro empresas cobram o raciocínio oculto como saída. Some esses tokens à saída se o modelo pensa antes de responder.

### Os preços incluem impostos?
Não. São preços de tabela em dólar, sem IOF nem outros tributos, e sem conversão de câmbio do cartão.

### Por que a DeepSeek é mais barata em certos horários?
A DeepSeek cobra metade do preço fora do horário de pico. A opção lote / fora de pico simula esse caso.
