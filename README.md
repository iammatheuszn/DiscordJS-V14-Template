# DiscordJS Template

Template base para bots Discord com JavaScript, arquitetura separada por comandos, eventos e funções. As respostas utilizam exclusivamente Discord Components V2, sem embeds.

## Tecnologias

- Node.js 20 ou superior
- discord.js 14.28.1

## Recursos

- Comando `/ping` com resposta em Components V2
- Registro automático dos comandos ao iniciar o bot
- Carregamento automático de comandos e eventos
- Terminal com logs curtos e banner THOPS
- Inicialização simplificada com `start.bat`

## Instalação

1. Instale o [Node.js](https://nodejs.org/).
2. Copie `config.json.example` para `config.json`.
3. Insira o token do bot no campo `token` de `config.json`.
4. Execute `start.bat`.

O `start.bat` verifica todas as dependências do projeto com o npm. Quando houver alguma ausente, ele executa `npm install`; caso estejam disponíveis, inicia o bot diretamente.

## Estrutura

```text
.
├── src
│   ├── commands
│   │   └── ping.js
│   ├── events
│   └── functions
├── config.json.example
├── index.js
├── start.bat
└── package.json
```

## Créditos

Mantido por [iammatheuszn](https://github.com/iammatheuszn).

## Licença

Distribuído sob a [Licença MIT](LICENSE).
