# api-mensagens-node

CRUD de mensagens em **Node.js puro** — sem Express, sem framework, sem dependências externas. Usa apenas o módulo `node:http` nativo, com middleware próprio, parser de query params manual e persistência em arquivo JSON.

Foi desenvolvido como exercício de fundamentos de Node.js, no estilo "construa antes de usar framework". Tudo que um framework (Express, Fastify) faria por baixo dos panos está implementado em código próprio aqui.

## O que tem

- `src/server.js` — servidor HTTP nativo com CORS aberto, dispatcher de rotas, body parser via middleware
- `src/routes.js` — definição de rotas (GET, POST, PUT, DELETE) usando regex do path
- `src/build-route-path.js` — converte `/mensagens/:id` em regex com capture groups
- `src/extract-query-params.js` — parser de querystring manual (`?search=foo`)
- `src/database.js` — classe `Database` com persistência em `db.json`, suporta select/insert/update/delete e busca por substring
- `src/middlewares/json.js` — body parser que monta objeto a partir de chunks da request
- `index.html` + `index.js` — frontend simples que consome a API e lista mensagens
- `package.json` — `type: module`, ESM nativo

## Como rodar

```bash
npm run dev
```

Sobe na porta 3000. O `db.json` é criado vazio automaticamente na primeira execução (já está no `.gitignore` — dados ficam só localmente).

Sem dependências de produção (`npm install` não precisa). O `--watch` que está no script `dev` é flag nativa do Node 18+.

## Endpoints

```
GET    /mensagens            lista tudo
GET    /mensagens?search=x   busca substring em name, email, whatsapp ou message
POST   /mensagens            cria { name, email, whatsapp, message }
PUT    /mensagens/:id        atualiza por id
DELETE /mensagens/:id        remove por id
```

CORS aberto pra qualquer origem (`Access-Control-Allow-Origin: *`) — é só pra estudo, não usar em produção sem ajustar.

## Frontend de demo

Abre `index.html` no navegador (com a API rodando local) e ele lista as mensagens. Para enviar, use `curl` ou Postman:

```bash
curl -X POST http://localhost:3000/mensagens \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@example.com","whatsapp":"31999999999","message":"Oi"}'
```

## O que aprendi fazendo

- Como o `req`/`res` chegam e o que tem dentro deles
- Que body de request vem em chunks via stream — precisa montar manualmente
- Padrão de middleware "callback-style" (mutação do `req` antes do handler)
- Por que regex com named groups (`(?<id>[a-z0-9-]+)`) salva a vida no roteamento
- Async no constructor de classe (e por que normalmente isso é ruim — aqui foi escolha consciente pra simplicidade)
