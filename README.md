# 🛒 ShopList — Lista de Compras

## 👤 Nome do Aluno
Nayara Lopes Marx

## 📚 Nome da Atividade
Atividade Prática — Lista de Compras

## 🎓 Disciplina
Desenvolvimento de Aplicações Móveis

---

## 📱 Descrição do App

O **ShopList** é um aplicativo mobile de lista de compras desenvolvido em **React Native** com **Expo**. O projeto foi desenvolvido como atividade prática para consolidar os conhecimentos em desenvolvimento mobile, incluindo componentes básicos, gerenciamento de estado, entrada de dados, renderização de listas e persistência local de dados.

O app possui um design **dark minimalista**, limpo e moderno, com foco em usabilidade e experiência do usuário.

---

## ✅ Funcionalidades

- ➕ **Adicionar itens** à lista com nome e categoria
- 📋 **Visualizar itens** cadastrados em uma lista organizada
- ✔️ **Marcar itens como comprados** com destaque visual (texto riscado e opacidade reduzida)
- 🗑️ **Excluir itens** individualmente
- 🧹 **Limpar toda a lista** com confirmação
- 📊 **Contador dinâmico** de itens pendentes e concluídos
- 🏷️ **Categorias por item**: geral, fruta, limpeza, bebida, laticínio, carne
- 💾 **Persistência local** com AsyncStorage — os dados são mantidos mesmo após fechar o app
- 🔄 **Progresso visual** em percentual no cabeçalho

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
|---|---|
| React Native | Framework para desenvolvimento mobile |
| Expo | Plataforma para rodar e publicar o app |
| TypeScript | Tipagem estática do JavaScript |
| useState | Gerenciamento de estado local |
| useEffect | Efeitos colaterais e ciclo de vida |
| TextInput | Entrada de dados pelo usuário |
| FlatList | Renderização eficiente da lista de itens |
| AsyncStorage | Persistência local dos dados |

---

## 📁 Estrutura do Projeto

```
Shopping/
├── src/
│   └── app/
│       ├── index.tsx        # Tela principal do app
│       └── _layout.tsx      # Layout raiz do Expo Router
├── assets/                  # Ícones e imagens
├── app.json                 # Configurações do Expo
├── package.json             # Dependências do projeto
├── .gitignore               # Arquivos ignorados pelo Git
└── README.md                # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Git](https://git-scm.com/)
- Aplicativo **Expo Go** no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/nayara-marx/Shopping.git
cd Shopping
```

**2. Instale as dependências**
```bash
npm install
```

**3. Instale o AsyncStorage**
```bash
npx expo install @react-native-async-storage/async-storage
```

**4. Inicie o projeto**
```bash
npx expo start
```

**5. Abra no celular**

Com o app **Expo Go** aberto no celular, escaneie o QR Code exibido no terminal.

**Ou acesse no navegador:** pressione `W` no terminal para abrir a versão web.

---

## 📸 Funcionalidades em Destaque

### Requisitos mínimos atendidos
| Requisito | Status |
|---|---|
| Campo de texto para digitar o nome do item | ✅ |
| Botão para adicionar item | ✅ |
| Listagem dos itens com FlatList | ✅ |
| Ação para marcar item como comprado | ✅ |
| Ação para excluir item | ✅ |
| Armazenamento local com AsyncStorage | ✅ |

### Desafios extras implementados
| Desafio | Status |
|---|---|
| Categoria por item (fruta, limpeza, bebida...) | ✅ |
| Contador de itens comprados e pendentes | ✅ |
| Botão para limpar toda a lista | ✅ |
| Destaque visual nos itens comprados | ✅ |

---

## 👩‍💻 Autora

**Nayara Lopes Marx** — Desenvolvimento de Aplicações Móveis
