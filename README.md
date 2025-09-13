# Node BFF + API + Observability Stack (Prometheus + Grafana)

Este projeto demonstra uma arquitetura simples com:
- **API (genérica)** em Node.js
- **BFF (Backend For Frontend)** em Node.js
- **Prometheus** para coleta de métricas
- **Grafana** para visualização

Tudo rodando em containers via **Docker Compose**. 🚀

---

## 📂 Estrutura de pastas

node-bff-app/
├── api/
│ ├── server.js # API genérica
│ └── Dockerfile
├── bff/
│ ├── server.js # BFF adaptando dados da API
│ └── Dockerfile
├── prometheus.yml # Configuração do Prometheus
├── docker-compose.yml # Orquestra os serviços
└── .dockerignore

yaml
Copiar código

---

## ⚙️ Como rodar

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/node-bff-app.git
   cd node-bff-app
Suba os containers:

bash
Copiar código
docker compose up --build -d
Acesse os serviços:

API → http://localhost:4000/orders

BFF → http://localhost:3000/orders-summary

Prometheus → http://localhost:9090

Grafana → http://localhost:3001

📊 Observabilidade
Endpoint de métricas do BFF
O BFF expõe métricas no formato Prometheus em:

bash
Copiar código
http://localhost:3000/metrics
Inclui:

Métricas padrão do prom-client (Node.js, memória, CPU, etc)

Métrica customizada:

bff_requests_total → contador de requisições recebidas no BFF

Prometheus
O Prometheus coleta automaticamente do BFF (configurado no prometheus.yml):

yaml
Copiar código
scrape_configs:
  - job_name: 'bff'
    static_configs:
      - targets: ['bff:3000']
Grafana
Login inicial: admin / admin (será solicitado trocar senha)

Configure a fonte de dados:

Tipo: Prometheus

URL: http://prometheus:9090

Depois, você pode importar dashboards prontos da comunidade, como:

Prometheus Stats (3662)

Node.js Metrics

🛠️ Tecnologias
Node.js

Express

Prometheus

Grafana

Docker Compose

🚀 Próximos Passos
Criar mais métricas customizadas (latência, erros, etc).

Adicionar um banco de dados (ex: PostgreSQL ou MongoDB).

Usar dashboards prontos no Grafana ou criar dashboards customizados.

Evoluir o BFF para agregar múltiplas APIs.

👨‍💻 Feito para estudo de Node.js, Docker e Observabilidade.
