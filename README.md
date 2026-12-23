# Cristian Lira · Portfólio

[![Desenvolvedor front-end em React e Vue](public/media/portfolio.jpg)](https://github.com/CristianLira-dev)

O portfólio apresenta sete projetos em português, inglês e espanhol. Cada página reúne a contribuição de Cristian, as tecnologias usadas, uma galeria navegável pelo teclado e links para o código. As quatro primeiras também incluem uma demonstração em vídeo.

| Projeto | Rota | O que explorar |
| --- | --- | --- |
| [Aura Finance](https://github.com/CristianLira-dev/Aura-Finance) | `/projetos/aura-finance/` | Seleção de lançamentos e reservas |
| [Lembraí](https://github.com/CristianLira-dev/Lembrai) | `/projetos/lembrai/` | Da mensagem no WhatsApp à prova no calendário |
| [Adote Patas](https://github.com/CristianLira-dev/TCC-AdotePatas) | `/projetos/adote-patas/` | Ficha da Jujuba e conversa com a ONG |
| [TaskFlow](https://github.com/CristianLira-dev/TaskFlow-Kanban) | `/projetos/taskflow/` | Movimentação de cartões no quadro Kanban |
| [Trilha Santista](https://github.com/CristianLira-dev/Trilha-Santista) | `/projetos/trilha-santista/` | Busca e visualização do percurso no mapa |
| [Floricultura Jardim](https://github.com/CristianLira-dev/Sistema-Floricultura) | `/projetos/floricultura-jardim/` | Estoque e consulta de endereço por CEP |
| [Life Clicks](https://github.com/CristianLira-dev/Life-Clicks) | `/projetos/life-clicks/` | Álbuns e envio de fotos |

## Catálogo e publicação

- [src/projects.js](src/projects.js) define a ordem, as rotas, as capas e os links dos projetos. As legendas ficam em [src/i18n/locales](src/i18n/locales) e as mídias em [public/projetos](public/projetos).
- `npm ci` instala o front-end. `npm test` confere as rotas, os arquivos e as traduções. `npm run lint` verifica o código.
- `npm run build` gera a pasta `dist` com uma página HTML por rota. Publique a pasta na raiz do domínio. Defina `VITE_SITE_URL` com a origem pública para gerar links canônicos e imagens de compartilhamento com URL absoluta. Na Vercel, a compilação também reconhece `VERCEL_PROJECT_PRODUCTION_URL`.
- O formulário usa a API Express de [backend](backend) para validar os dados em `POST /api/email`. Instale suas dependências com `npm ci --prefix backend` e inicie o serviço com `npm run server`. Se estiver em outro domínio, defina `VITE_API_URL` com a origem do serviço.
- O envio usa EmailJS no navegador após a validação. A compilação recebe os identificadores públicos `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY`. O modelo recebe `email`, `assunto` e `mensagem`.

## Créditos

As imagens e os vídeos de demonstração vieram dos projetos vinculados acima. Os exemplos de Aura Finance e Lembraí usam dados fictícios. No Adote Patas, o formulário preenchido e o chat são simulações.

Adote Patas foi o TCC de Cristian Lira, Diogo Rodrigues, Marcella Rossinoli, Inácio Andrade e Giulia Baptista na ETEC de Praia Grande.

[Licença MIT](LICENSE) · Copyright (c) 2026 Cristian Lira · Copyright (c) 2025 Cristian Albertino de Lira Filho · Copyright (c) 2025 CristianLira-dev
