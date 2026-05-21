🛒 Shopping

Nayara Lopes Marx

Nome da Atividade
Atividade Prática — Desenvolvimento Mobile com React Native
Descrição do App
O Shopping é um aplicativo de lista de compras desenvolvido em React Native com Expo.
O usuário pode:

Adicionar itens com nome e categoria (fruta, limpeza, bebida, laticínio, carne, geral)
Visualizar os itens em uma lista organizada com FlatList
Marcar itens como comprados (com texto riscado e destaque visual)
Excluir itens individualmente
Limpar toda a lista com confirmação
Ver o contador de itens pendentes e comprados
Ter os dados persistidos localmente com AsyncStorage — os itens continuam salvos mesmo após fechar o app

Tecnologias utilizadas

React Native + Expo
useState para gerenciamento de estado
useEffect para carregar e salvar dados
TextInput para entrada de texto
FlatList para renderização eficiente da lista
@react-native-async-storage/async-storage para persistência local

Como executar o projeto
Pré-requisitos

Node.js instalado
Expo Go instalado no celular (Android ou iOS)

Passos
bash# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/ShopList.git
cd Shopping

# 2. Instale as dependências
npm install

# 3. Instale o AsyncStorage
npx expo install @react-native-async-storage/async-storage

# 4. Inicie o projeto
npx expo start

Escaneie o QR Code exibido no terminal com o app Expo Go no seu celular.

Funcionalidades extras implementadas

✅ Categoria por item (fruta, limpeza, bebida, laticínio, carne, geral)
✅ Contador de itens comprados e pendentes
✅ Botão para limpar toda a lista
✅ Itens comprados com cor diferente e texto riscado