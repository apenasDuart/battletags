# BattleTags

Jogo multiplayer em tempo real no navegador (dinâmica de pega-pega) construído com **Node.js**, **Express** e **Socket.io (WebSockets)**.

## Funcionalidades

- **Sincronização em Tempo Real:** Atualização contínua de posição dos jogadores conectados via WebSockets.
- **Lógica Autoritativa no Servidor:** Verificação de distância e detecção de colisão para troca do pegador diretamente no servidor.
- **Gerenciamento de Conexões:** Entrada com posição aleatória e reatribuição automática de pegador quando jogadores conectam ou desconectam.

## Tecnologias

- **Node.js**
- **Express 5**
- **Socket.io 4**
- **HTML5 / CSS3 / JavaScript**

## Como Executar

```bash
# Instalar dependências
npm install

# Iniciar o servidor
node server/index.js
```

Acesse `http://localhost:3000` em duas ou mais abas para testar o modo multiplayer.
