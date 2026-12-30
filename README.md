# Conecta Médico

Aplicação de apresentação para busca de especialistas, cadastro, agendamento e depoimentos. A interface está migrada para React e TypeScript com Vite.

## Requisitos

- Node.js LTS com npm.

## Desenvolvimento

```powershell
npm install
npm run dev
```

## Verificações e build

```powershell
npm run typecheck
npm run lint
npm run build
```

O build de produção é gerado em `dist/`. Para visualizá-lo localmente:

```powershell
npm run preview
```

## Páginas

- `index.html`: página inicial
- `consultar.html`: filtros e resultados de especialistas
- `cadastro.html`: formulário de cadastro
- `agendamentos.html`: formulário de agendamento
- `comentarios.html`: depoimentos e envio de comentário
- `FaleConosco.html`: formulário de contato e dúvidas frequentes

As telas de cadastro, agendamento, comentários e contato funcionam apenas no navegador. Os dados não são enviados a uma API nem persistidos após sair ou recarregar a página.
