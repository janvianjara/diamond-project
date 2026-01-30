"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user_bids", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
      },
      bid_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "bids",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      current_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("now"),
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("now"),
      },
      deleted_at: {
  type: Sequelize.DATE,
  allowNull: true,
},

    });

    await queryInterface.addConstraint("user_bids", {
      fields: ["bid_id", "user_id"],
      type: "unique",
      name: "unique_user_bid_per_auction",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("user_bids");
  },
};
