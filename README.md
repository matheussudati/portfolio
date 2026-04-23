# Matheus Sudati — Portfolio

Portfólio pessoal de **Matheus Henrique Sudati do Amaral**, desenvolvedor Full-Stack.

Construído com foco em performance, animações fluidas e design profissional.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [TailwindCSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) para animações
- [BoxIcons](https://boxicons.com/) e [React Icons](https://react-icons.github.io/react-icons/) para ícones (inclui ícones das linguagens/tecnologias)
- Tema **dark / light** com toggle persistente

## Estrutura

```
portfolio/
├── app/
│   ├── layout.tsx        # Layout global + fontes + theme provider
│   ├── page.tsx          # Montagem das seções
│   └── globals.css       # Tailwind + tokens de design
├── components/           # Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer, etc.
├── lib/
│   ├── data.ts           # Dados centralizados (bio, skills, projetos, experiência, etc.)
│   └── utils.ts          # Helpers
├── public/
│   └── Matheus_Sudati_Curriculo.pdf
└── ...
```

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Build de produção

```bash
npm run build
npm start
```

## Deploy

Recomendado na [Vercel](https://vercel.com). Basta conectar o repositório no dashboard — nenhuma configuração adicional é necessária.

## Personalizando o conteúdo

Todos os textos, projetos, experiências e skills ficam em `lib/data.ts`. Edite esse arquivo para atualizar o site — os componentes consomem os dados automaticamente.

## Contato

- E-mail: matheus.henrique.sudati@gmail.com
- LinkedIn: [matheus-sudati](https://www.linkedin.com/in/matheus-sudati/)
- GitHub: [matheussudati](https://github.com/matheussudati)
