const { Events } = require('discord.js');
const { registerCommands } = require('../../functions/registerCommands');
const { log } = require('../../functions/terminal');

module.exports = {
  name: Events.ClientReady,
  once: true,

  async execute(client) {
    try {
      await registerCommands(client);
      log(`Online: ${client.user.tag}`);
      log(`${client.commands.size} comando(s) registrado(s).`);
    } catch (error) {
      log(`Falha ao registrar comandos: ${error.message}`);
    }
  }
};
