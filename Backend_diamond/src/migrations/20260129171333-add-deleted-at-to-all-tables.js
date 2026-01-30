"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // USERS
    await queryInterface.addColumn("users", "deleted_at", {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // DIAMONDS
    await queryInterface.addColumn("diamonds", "deleted_at", {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // BIDS
    await queryInterface.addColumn("bids", "deleted_at", {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // USER_BIDS
    await queryInterface.addColumn("user_bids", "deleted_at", {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // BID_HISTORY
    await queryInterface.addColumn("bid_history", "deleted_at", {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // BID_RESULTS
    await queryInterface.addColumn("bid_results", "deleted_at", {
      type: Sequelize.DATE,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    // USERS
    await queryInterface.removeColumn("users", "deleted_at");

    // DIAMONDS
    await queryInterface.removeColumn("diamonds", "deleted_at");

    // BIDS
    await queryInterface.removeColumn("bids", "deleted_at");

    // USER_BIDS
    await queryInterface.removeColumn("user_bids", "deleted_at");

    // BID_HISTORY
    await queryInterface.removeColumn("bid_history", "deleted_at");

    // BID_RESULTS
    await queryInterface.removeColumn("bid_results", "deleted_at");
  },
};
