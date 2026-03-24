'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('annotations', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },

      user_id: {
        type: Sequelize.UUID,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },

      video_id: {
        type: Sequelize.UUID,
        unique: true, // one-to-one
        references: {
          model: 'videos',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },

      created_at: Sequelize.DATE,
      updated_at: Sequelize.DATE,
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('annotations');
  },
};