"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("bid_history", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
      },
      user_bid_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "user_bids",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      old_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      new_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      edited_at: {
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
    await queryInterface.dropTable("bid_history");
  },
};
