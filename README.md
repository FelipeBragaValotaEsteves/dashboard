# Relatório – Dashboard de Dados e Observabilidade com Prometheus e Grafana

## 1. Introdução

Este relatório apresenta o desenvolvimento de um dashboard integrado utilizando PostgreSQL, Node.js, Prometheus e Grafana com o objetivo de analisar dados de vendas e monitorar métricas de desempenho da API. A solução foi construída em containers Docker e contempla tanto indicadores derivados do banco de dados quanto métricas de observabilidade obtidas via Prometheus.

---

## 2. Métricas Escolhidas

### 2.1. Métricas de Negócio (SQL)

As métricas geradas a partir do banco de dados foram selecionadas para oferecer uma visão clara sobre a distribuição das vendas, o comportamento por categorias e o volume total de registros. As principais métricas escolhidas foram:

* **Total de vendas por categoria:** mostra a soma dos valores vendidos em cada grupo, permitindo identificar categorias com maior representatividade.
* **Últimas vendas registradas:** fornece uma visão atualizada das transações mais recentes.
* **Total de registros de vendas:** indicador simples que demonstra o volume de dados armazenados.

Essas métricas refletem diretamente a dinâmica do negócio e servem como base para análises mais profundas sobre performance comercial.

### 2.2. Métricas de Observabilidade (Prometheus)

As métricas expostas pela API por meio do endpoint `/metrics` e coletadas pelo Prometheus foram definidas para monitorar comportamento, saúde e desempenho da aplicação.

As principais métricas utilizadas foram:

* **http_requests_total:** contador de todas as requisições HTTP recebidas pela API. Indica volume de tráfego e permite análises por métodos, rotas e códigos de status.
* **http_request_duration_seconds:** histograma que permite entender a distribuição do tempo de resposta da aplicação. Facilita a identificação de lentidão ou gargalos.
* **Taxa de erros:** consultas em Prometheus baseadas nos códigos de status 4xx e 5xx, possibilitando a medição de falhas por percentual ou volume.
* **Tempo médio de resposta:** cálculo obtido dividindo o total de duração pelo total de requisições, útil para acompanhar a experiência do usuário.

Essas métricas fornecem uma visão operacional fundamental para garantir o bom funcionamento do sistema e antecipar falhas.

---

## 3. Consultas SQL Utilizadas

As consultas abaixo foram implementadas no Grafana para construir os painéis da seção de dados.

### 3.1. Vendas por Categoria

```sql
SELECT categoria, SUM(valor) AS total_vendas
FROM vendas
GROUP BY categoria
ORDER BY total_vendas DESC;
```

Objetivo: identificar categorias que mais geram receita.

### 3.2. Últimas Vendas Registradas

```sql
SELECT id, categoria, valor, data_venda
FROM vendas
ORDER BY data_venda DESC, id DESC
LIMIT 20;
```

Objetivo: exibir um histórico recente de vendas.

### 3.3. Total de Registros de Vendas

```sql
SELECT COUNT(*) AS total_registros
FROM vendas;
```

Objetivo: mostrar a quantidade total de transações salvas no banco.

---

## 4. Consultas PromQL Utilizadas

### 4.1. Tempo Médio de Resposta

```promql
rate(http_request_duration_seconds_sum[1m])
/
rate(http_request_duration_seconds_count[1m])
```

### 4.2. Total de Requisições no Período

```promql
sum(increase(http_requests_total[5m]))
```

### 4.3. Percentual de Erros (4xx e 5xx)

```promql
100 * (
  sum(rate(http_requests_total{status_code=~"4..|5.."}[5m]))
  /
  sum(rate(http_requests_total[5m]))
)
```

---

## 5. Insights Obtidos com o Dashboard

A partir das consultas SQL e das métricas coletadas via Prometheus, foi possível observar os seguintes pontos:

1. **Análise de categorias de venda:** o painel de vendas por categoria evidencia quais produtos ou grupos são mais relevantes para a receita. Categorias como eletrônicos e games tendem a apresentar maiores volumes financeiros.

2. **Acompanhamento operacional:** a lista de últimas vendas permite verificar rapidamente se os dados continuam sendo registrados corretamente, servindo como um monitoramento do fluxo transacional.

3. **Volume de dados armazenados:** o indicador de total de registros mostra se o volume está crescendo de forma contínua, o que pode demandar ações futuras de arquivamento ou otimização.

![dash-vendas](./img/dash-vendas.png)

4. **Desempenho da API:** o tempo médio de resposta permite entender se a API segue estável. A análise por buckets também ajuda a perceber variações ao longo de minutos.

5. **Erros e disponibilidade:** a taxa de erros demonstra a saúde geral dos endpoints. Caso apareçam picos, isso pode indicar falhas momentâneas, rotas com problemas ou sobrecarga.

6. **Tráfego de requisições:** o agregador de requisições nos últimos minutos mostra a intensidade de uso da API, ajudando a identificar horários de maior demanda.

![dash-prometheus](./img/dash-prometheus.png)

---

## 6. Conclusão

A criação do dashboard de dados e observabilidade integrou métricas de negócio com indicadores de performance da API, proporcionando uma visão completa tanto dos resultados quanto da saúde operacional do sistema. A união entre PostgreSQL, Node.js, Prometheus e Grafana formou uma solução robusta, modular e fácil de escalar.

A análise final demonstra que o conjunto de métricas implementado oferece visibilidade sobre padrões de venda, funcionamento interno da aplicação, comportamento do tráfego e possíveis erros. Isso contribui para tomada de decisão, identificação de gargalos e melhoria contínua das operações.


