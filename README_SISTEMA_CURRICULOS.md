# Sistema de Cadastro de Currículos - Firma Osório

## 📋 Descrição do Projeto

Sistema web de cadastro e gerenciamento de currículos desenvolvido com **Next.js**, **React Hook Form** e **Tailwind CSS**. A aplicação permite que candidatos registrem seus dados profissionais e que gestores visualizem e gerenciem os currículos cadastrados.

### Funcionalidades Principais

✅ **Cadastro Completo de Currículo** com campos dinâmicos
- Nome, cargo desejado, email, telefone, CPF
- Resumo profissional
- Experiências profissionais (campo dinâmico)
- Formações acadêmicas (campo dinâmico)
- Habilidades (campo dinâmico)
- Upload fake de foto de perfil

✅ **Validação Robusta**
- Validação em tempo real com Yup
- Máscaras automáticas (telefone, CPF)
- Mensagens de erro específicas com Sonner

✅ **Sistema de Busca e Filtro**
- Busca em tempo real por nome ou cargo
- Listagem com paginação implícita
- Estatísticas dinâmicas

✅ **Gerenciamento de Dados**
- Persistência em localStorage
- Opção de deletar currículos
- Visualização de detalhes

✅ **Design Responsivo**
- Layout adaptável para mobile, tablet e desktop
- Utilização de Tailwind CSS
- Ícones com React Icons

---

## 🛠️ Stack Tecnológico

| Tecnologia | Versão | Propósito |
|------------|--------|----------|
| **Next.js** | 16.1.7 | Framework React com App Router |
| **React** | 19.2.3 | Biblioteca UI |
| **React Hook Form** | 7.72.0 | Gerenciamento de formulários |
| **Yup** | (instalado) | Validação de schemas |
| **Tailwind CSS** | 4 | Estilização |
| **Sonner** | (instalado) | Notificações toast |
| **React Icons** | (instalado) | Ícones SVG |
| **TypeScript** | 5 | Tipagem estática |

---

## 📁 Estrutura do Projeto

```
app/
├── componentes/
│   ├── footer.tsx                # Rodapé global
│   ├── header.tsx                # Cabeçalho global
│   ├── menu_nav.tsx              # Menu de navegação
│   ├── form-cadastro.tsx         # Formulário dinâmico
│   └── lista-curriculos.tsx      # Lista e busca de currículos
├── lib/
│   └── curricuros-store.ts       # Gerenciamento de dados (localStorage)
├── paginas/
│   ├── pagina_inicio/            # Home
│   ├── pagina_sobre/             # Sobre nós
│   ├── pagina_contato/           # Contato
│   └── pagina_cadastro/          # ⭐ Cadastro de currículos
├── providers/
│   └── sonner-provider.tsx       # Provider do Sonner
├── layout.tsx                    # Layout raiz
├── page.tsx                      # Home page
└── globals.css                   # Estilos globais

public/
└── avatars/
    └── default.svg               # Avatar padrão
```

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/sistema-curriculos.git
cd sistema-curriculos

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse a aplicação em: `http://localhost:3000`

### Comandos Disponíveis

```bash
npm run dev      # Iniciar servidor de desenvolvimento
npm run build    # Gerar build para produção
npm run start    # Iniciar servidor de produção
npm run lint     # Verificar eslint
```

---

## 📝 Guia de Uso

### Cadastro de Currículo

1. Clique em **"Mande seu Currículo"** no menu
2. Preencha os campos obrigatórios (marcados com *)
3. (Opcional) Faça upload de foto de perfil
4. Adicione múltiplas experiências profissionais
5. Adicione formações acadêmicas
6. Liste suas habilidades
7. Clique em **"Salvar Currículo"**

### Busca de Currículos

1. Role até a seção **"Currículos Cadastrados"**
2. Use a barra de busca para filtrar por nome ou cargo
3. Clique em **"Ver detalhes"** para mais informações
4. Use **"Deletar"** para remover um currículo

---

## ✨ Recursos Implementados

### ✅ Formulário Dinâmico (Desafio 1)
- Uso de `useFieldArray` do React Hook Form
- Adicionar/remover experiências profissionais dinamicamente
- Adicionar/remover formações acadêmicas dinamicamente
- Adicionar/remover habilidades dinamicamente
- Validação de cada campo adicionado

### ✅ Filtro e Busca em Tempo Real (Desafio 2)
- Busca automática enquanto digita
- Filtro por nome ou cargo
- Debounce para otimização
- Contagem de resultados

### ✅ Estados de UI Avançados
- ✓ Botões com hover, focus e disabled
- ✓ Links ativos no menu (active state)
- ✓ Toasts com descrição específica de erro
- ✓ Ícones representativos para cada seção
- ✓ Responsividade total
- ✓ Validação visual em tempo real

---

## 🎨 Design e Responsividade

O projeto segue uma paleta de cores clean e profissional:
- **Primária**: Azul (#3B82F6)
- **Secundárias**: Verde, Roxo, Laranja (por seção)
- **Neutras**: Tons de cinza

Layout totalmente responsivo com breakpoints do Tailwind:
- 📱 Mobile (< 640px)
- 📱 Tablet (640px - 1024px)
- 💻 Desktop (> 1024px)

---

## 💾 Persistência de Dados

Os dados são armazenados em `localStorage` no navegador:
- Chave: `curriculos_data`
- Formato: JSON
- Estrutura: Array de objetos currículo

### Estrutura do Currículo

```typescript
interface Curriculo {
  id: string;
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string; // Formato: (11) 99999-9999
  cpf: string; // Formato: 000.000.000-00
  resumoProfissional: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  habilidades: string[];
  fotoPerfil: string; // Data URL
  dataCadastro: string;
}
```

---

## 🔐 Validação de Dados

Validação rigorosa com Yup:
- **Nome**: Mínimo 3 caracteres
- **Email**: Formato válido
- **Telefone**: Formato (11) 99999-9999
- **CPF**: Formato 000.000.000-00
- **Resumo**: Mínimo 20 caracteres
- **Experiência**: Mínimo 10 caracteres na descrição
- **Campos obrigatórios**: Todos os marcados com *

---

## 🎯 Melhorias Futuras

- [ ] Integração com backend (API REST)
- [ ] Autenticação de usuários
- [ ] Upload real de imagens
- [ ] Exportação de currículo em PDF
- [ ] Compartilhamento de perfil
- [ ] Dashboard de estatísticas
- [ ] Notificações por email
- [ ] Sistema de ratings/avaliações
- [ ] Integração com LinkedIn

---

## 📄 Licença

Este projeto está sob licença MIT.

---

## 👥 Autores

**Desenvolvido por:** Lima & Cristian → **Firma Osório**

---

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através dos links de contato no site.

---

**Versão:** 0.1.0  
**Data:** Maio de 2026  
**Status:** ✅ Funcional e Testado
