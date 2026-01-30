"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("diamonds", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      base_price: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("now"),
      },
      deleted_at: {
  type: Sequelize.DATE,
  allowNull: true,
},

    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("diamonds");
  },
};
