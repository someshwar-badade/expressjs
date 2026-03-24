'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('user_roles', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: Sequelize.UUID,
    references: { model: 'users', key: 'id' },
    onDelete: 'CASCADE',
  },
  role_id: {
    type: Sequelize.UUID,
    references: { model: 'roles', key: 'id' },
    onDelete: 'CASCADE',
  },
});
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.dropTable('user_roles');
  }
};
