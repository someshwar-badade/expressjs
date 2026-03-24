'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable('role_permissions', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  role_id: {
    type: Sequelize.UUID,
    references: { model: 'roles', key: 'id' },
    onDelete: 'CASCADE',
  },
  permission_id: {
    type: Sequelize.UUID,
    references: { model: 'permissions', key: 'id' },
    onDelete: 'CASCADE',
  },
});
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.dropTable('role_permissions');
  }
};
