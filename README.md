# Vitrine Digital

[Abrir a demonstração](https://vitrine-digital-cyan.vercel.app/)

Catálogo feito com Next.js 15, React 19, Tailwind CSS e Axios. Os produtos vêm da Fake Store API. A compra é simulada.

## Como experimentar

1. Escolha um dos produtos e clique em **Comprar Agora**.
2. Altere a quantidade e confira o total.
3. Confirme a compra para visualizar a mensagem de conclusão.

## Execução local

```bash
git clone https://github.com/Luiz-de-Lima/vitrine_digital.git
cd vitrine_digital
npm install
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Use `npm run build` para gerar a versão de produção.

## Verificação manual

- Confira se o [catálogo](src/app/page.jsx) exibe os produtos retornados pelo [serviço](src/services/services.js).
- Bloqueie a requisição a `fakestoreapi.com` nas ferramentas do navegador e recarregue a página. A interface deve avisar sobre a falha.
- Desbloqueie a requisição e clique em **Tentar novamente**. O catálogo deve voltar sem recarregar a página.
