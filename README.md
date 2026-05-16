## Sobre o Projeto

 É um painel administrativo desenvolvido para uma firma gerenciar todo o processo de recrutamento e contratação de novos funcionários de forma centralizada e eficiente. Este é um sistema **administrativo** que permite aos gestores de RH e recrutadores organizar, visualizar e gerenciar currículos de candidatos.

## Objetivo

Este painel oferece uma solução integrada para:
- **Receber e organizar currículos** de candidatos interessados em posições na empresa
- **Gerenciar candidatos** em um único dashboard centralizado
- **Facilitar a comunicação** com candidatos através de formulários de contato
- **Organizar informações de forma estruturada** para melhor tomada de decisão no processo seletivo

## Funcionalidades Principais

- **Cadastro de Candidatos**: Formulário de cadastro para coleta de dados de candidatos
- **Listagem de Currículos**: Visualização centralizada de todos os currículos recebidos
- **Formulário de Contato**: Sistema de comunicação com candidatos
- **Portal Informativos**: Páginas sobre a empresa com informações sobre vagas e processos seletivos
- **Interface Responsiva**: Acessível em dispositivos móveis e desktops

## Tecnologias Utilizadas

- **Next.js**: Framework React para aplicação web moderna
- **TypeScript**: Tipagem estática para maior segurança
- **React**: Biblioteca para construção de UI
- **Tailwind CSS**: Framework de estilização utilitária
- **PostCSS**: Processamento avançado de CSS
- **Sonner**: Notificações e feedback visual

## Estrutura do Projeto (Explicada pelo chatgpt)

```
app/
├── componentes/          # Componentes reutilizáveis da aplicação
│   ├── header.tsx       # Cabeçalho do site
│   ├── footer.tsx       # Rodapé
│   ├── menu_nav.tsx     # Navegação principal
│   ├── form-cadastro.tsx # Formulário de cadastro de candidatos
│   └── lista-curriculos.tsx # Listagem de currículos
├── paginas/             # Páginas da aplicação
│   ├── pagina_inicio/   # Página inicial com seções principais
│   ├── pagina_cadastro/ # Página de cadastro de candidatos
│   ├── pagina_contato/  # Página de contato
│   └── pagina_sobre/    # Página sobre a empresa
├── lib/                 # Utilitários e lógica compartilhada
└── providers/           # Provedores de contexto (Sonner notifications)
```

### Pré-requisitos
- Node.js (v16 ou superior)
- npm ou yarn

### Como faz a Instalação

1. Clone o repositório
```bash
git clone <url-do-repositorio>
```

2. Instale as dependências
```bash
npm install
```

3. Execute o servidor de desenvolvimento
```bash
npm run dev
```

4. Acesse a aplicação em `http://localhost:3000`