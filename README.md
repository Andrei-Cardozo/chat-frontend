Frontend (chat-frontend)
# Visão Geral

Frontend desenvolvido em React responsável pela interface de usuário do sistema de chat em tempo real. Permite login, seleção de salas e comunicação via WebSocket com o backend.

# Tecnologias Utilizadas
React
React Router DOM
Socket.IO Client
Axios

# Funcionalidades
Login de usuário
Listagem de salas disponíveis
Entrada em salas específicas
Chat em tempo real
Exibição de mensagens enviadas e recebidas
Integração com WebSocket

# Estrutura de Páginas
/login: autenticação de usuário
/rooms: seleção de salas
/chat/:roomId: interface de chat em tempo real

# Instalação
npm install

# Execução
npm start

Frontend disponível em:

http://localhost:3001

# Fluxo da Aplicação
Usuário realiza login
Backend retorna token JWT
Token é armazenado no localStorage
Socket.IO é inicializado com autenticação
Usuário seleciona uma sala
Usuário entra na sala via WebSocket
Mensagens são enviadas e recebidas em tempo real

# Eventos WebSocket

Envio:

send_message
join_room

Recebimento:

new_message
room_users
message_sent

# Observações
O frontend não realiza persistência de dados
Todo estado de mensagens é recebido via WebSocket
A aplicação depende do backend estar ativo para funcionamento completo


## Introdução ao Create React App

Este projeto foi inicializado com o Create React App.

## Scripts disponíveis

No diretório do projeto, você pode executar:

npm start

Executa o aplicativo no modo de desenvolvimento.
Abra http://localhost:3000 para visualizar no navegador.

A página será recarregada automaticamente quando você fizer alterações.
Você também pode ver erros de lint no console.

npm test

Inicia o executor de testes no modo interativo de observação.
Consulte a seção sobre execução de testes para mais informações.

npm run build

Compila o aplicativo para produção na pasta build.
Ele empacota corretamente o React em modo de produção e otimiza a build para melhor desempenho.

A build é minificada e os nomes dos arquivos incluem hashes.
Seu aplicativo está pronto para ser implantado!

Consulte a seção sobre deploy para mais informações.

npm run eject

## Observação: esta é uma operação irreversível. Depois de executar eject, não é possível voltar!

Se você não estiver satisfeito com as opções de build e configuração, pode executar eject a qualquer momento.
Este comando removerá a dependência única de build do seu projeto.

Em vez disso, ele copiará todos os arquivos de configuração e dependências transitivas (webpack, Babel, ESLint etc.) diretamente para o seu projeto, dando controle total sobre eles.
Todos os comandos, exceto eject, continuarão funcionando, mas apontarão para os scripts copiados, permitindo personalização.

Neste ponto, você está por conta própria.

Você não precisa usar eject. O conjunto de funcionalidades padrão já é suficiente para projetos pequenos e médios, e você não deve se sentir obrigado a utilizá-lo.
No entanto, entendemos que essa ferramenta não seria útil se você não pudesse personalizá-la quando necessário.

## Saiba mais

Você pode aprender mais na documentação do Create React App.

Para aprender React, consulte a documentação oficial do React.

## Divisão de código (Code Splitting)

Esta seção foi movida para:
https://facebook.github.io/create-react-app/docs/code-splitting

Análise do tamanho do bundle

Esta seção foi movida para:
https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size

## Criando um Progressive Web App (PWA)

Esta seção foi movida para:
https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app

## Configuração avançada

Esta seção foi movida para:
https://facebook.github.io/create-react-app/docs/advanced-configuration

## Deploy

Esta seção foi movida para:
https://facebook.github.io/create-react-app/docs/deployment

## Falha ao minificar o npm run build

Esta seção foi movida para:
https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify