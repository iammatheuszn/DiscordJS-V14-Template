# Template Discord.js v14

Template pequeno pra começar um bot sem montar carregador de comando e evento do zero. Usa discord.js 14.28 e responde em Components V2.

## O que vem

- Carregamento automático de comandos e eventos.
- `/ping` de exemplo.
- Registro dos comandos quando o bot inicia.
- Banner e logs curtos no terminal.
- `start.bat` que confere as dependências antes de abrir.

## Rodando

1. Instale o Node.js.
2. Copie `config.json.example` para `config.json`.
3. Coloque o token do bot em `token`.
4. Rode `start.bat` ou `npm start`.

Se faltar alguma dependência, o `start.bat` roda `npm install` antes de iniciar.

## Estrutura

```text
src/
  commands/ping.js
  events/
  functions/
index.js
config.json.example
start.bat
package.json
```

Comandos ficam em `src/commands`, eventos em `src/events` e o resto em `src/functions`. O `index.js` carrega as pastas e registra os comandos.

## Licença

MIT.
