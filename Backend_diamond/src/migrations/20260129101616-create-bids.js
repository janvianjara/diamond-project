"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("bids", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
      },
      diamond_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "diamonds",
          key: "id",
        },
        onDelete: "RESTRICT",
      },
      base_bid_price: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      start_time: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      end_time: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM("DRAFT", "ACTIVE", "CLOSED"),
        defaultValue: "DRAFT",
      },
      created_by: {
        type: Sequelize.UUID,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "SET NULL",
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
    await queryInterface.dropTable("bids");
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_bids_status";'
    );
  },
};
