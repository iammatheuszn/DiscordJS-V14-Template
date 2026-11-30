const { Events, MessageFlags } = require('discord.js');
const { createContainer } = require('../../functions/createContainer');
const { log } = require('../../functions/terminal');

module.exports = {
  name: Events.InteractionCreate,

  async execute(interaction) {
    if (!interaction.isChatInputCommand()) {
      return;
    }

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      log(`Erro em /${interaction.commandName}: ${error.message}`);

      const reply = {
        components: [createContainer('## Erro\nNão foi possível executar este comando.', 0xED4245)],
        flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
      };

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply);
        return;
      }

      await interaction.reply(reply);
    }
  }
};
