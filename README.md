# Blog • Integração de Notícias (NewsAPI)

Este projeto adiciona uma seção de notícias ao `blog.html`, mantendo todo o layout, estilos e funcionalidades existentes. Para garantir confiabilidade (evitar CORS e expor chaves), um pequeno backend proxy em Node/Express foi incluído.

## Requisitos
- Node.js 18+ (recomendado)

## Configuração
1. Abra um terminal na pasta do projeto.
2. Instale dependências:
   ```bash
   npm install
   ```
3. (Opcional) Crie um arquivo `.env` na raiz do projeto, baseado em `.env.example`:
   ```env
   NEWSAPI_KEY=bbc49f6f51ce49ed93a9287498f9f5af
   PORT=3000
   ```
   Caso não crie `.env`, o servidor usará a chave padrão do arquivo `server.js`.

## Executando
- Inicie o servidor:
  ```bash
  npm start
  ```
- Abra no navegador:
  - http://localhost:3000/blog.html

O servidor fará:
- Servir os arquivos estáticos do projeto.
- Proxy para a NewsAPI em:
  - `GET /api/news/top-headlines?country=br&category=technology&pageSize=10`
  - `GET /api/news/search?q=tecnologia&pageSize=10`

O front (`js/news.js`) tenta o backend primeiro e, se indisponível, tenta a NewsAPI direta com fallbacks de CORS (apenas para testes locais).

## Ajustes úteis
- Quantidade de cards: altere `PAGE_SIZE` em `js/news.js`.
- Termos de busca: edite o array `terms` em `js/news.js`.
- Chave da NewsAPI: defina `NEWSAPI_KEY` no `.env`.

## Observações
- Não é recomendado expor chaves no front-end em produção.
- Para produção, mantenha o backend ativo e desative fallbacks de proxy CORS no front.
