"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("bid_results", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
      },
      bid_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: "bids",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      winner_user_id: {
        type: Sequelize.UUID,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "SET NULL",
      },
      winning_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      declared_at: {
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
    await queryInterface.dropTable("bid_results");
  },
};
