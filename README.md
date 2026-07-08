# RadarTech API

API do **RadarTech**, um calendário centralizado para descoberta de eventos de tecnologia pelo Brasil.

Esta base foi desenhada para ser consumida por:

- Frontend Web em React;
- App Mobile futuro em React Native ou Flutter;
- Serviços futuros de analytics e relatórios.

## Stack

- Node.js
- TypeScript
- NestJS
- PostgreSQL
- Prisma
- Swagger/OpenAPI
- Docker Compose

## Conceito da arquitetura

```txt
React Web
React Native / Flutter no futuro
        ↓
RadarTech API - NestJS
        ↓
PostgreSQL
```

No futuro:

```txt
React Web / Mobile
        ↓
RadarTech API - NestJS
        ↓
PostgreSQL
        ↑
Python Analytics API
```

## Como rodar

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env`:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Suba o PostgreSQL com Docker:

```bash
docker compose up -d
```

Gere o client do Prisma:

```bash
npm run prisma:generate
```

Crie as tabelas iniciais:

```bash
npm run prisma:migrate -- --name init
```

Rode a API:

```bash
npm run start:dev
```

A API ficará disponível em:

```txt
http://localhost:3000/api/v1
```

A documentação Swagger ficará em:

```txt
http://localhost:3000/docs
```

## Rotas iniciais

```http
GET /api/v1/health
GET /api/v1/events
GET /api/v1/events/:id
POST /api/v1/events
```

## Decisões importantes

- API versionada em `/api/v1`;
- Respostas pensadas para web e mobile;
- Eventos públicos não exigem login;
- Administração e criação de eventos entrarão com autenticação em fase posterior;
- PostgreSQL como banco central;
- Prisma para migrations e acesso ao banco;
- Python Analytics API pode ser adicionado no futuro para dashboards e relatórios.
