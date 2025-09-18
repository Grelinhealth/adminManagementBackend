const { db } = require("../models");
const logger = require("../config/loggerApi.js");
const { QueryTypes } = require("sequelize");

const clientModel = db.clientModal;
const userModel = db.userModel;

const createClient = async (clientDetails) => {
  try {
    return await clientModel.create(clientDetails);
  } catch (error) {
    logger.error("Error in clientRepository - createClient:", error);
  }
};

const getClient = async (id) => {
  try {
    return await clientModel.findByPk(id);
  } catch (error) {
    logger.error("Error in clientRepository - getClient:", error);
  }
};

const getAllClient = async () => {
  try {
    return await clientModel.findAll();
  } catch (error) {
    logger.error("Error in clientRepository - getAllClient:", error);
  }
};

const updateClient = async (id, client) => {
  try {
    return await clientModel.update(client, {
      where: { id },
      returning: true,
    });
  } catch (error) {
    logger.error("Error in clientRepository - updateClient:", error);
  }
};

const deleteClient = async (id) => {
  try {
    return await clientModel.destroy({ where: { id } });
  } catch (error) {
    logger.error("Error in clientRepository - deleteClient:", error);
  }
};

const getDashboardCount = async () => {
  try {
    const row = await db.sequelize.query(
      `
      SELECT
        u.total_users,
        u.active_users,
        c.total_clients,
        c.active_clients
      FROM
        (SELECT
           COUNT(*) AS total_users,
           SUM(CASE WHEN status = 'Active' THEN 1 ELSE 0 END) AS active_users
         FROM users) u
      CROSS JOIN
        (SELECT
           COUNT(*) AS total_clients,
           SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_clients
         FROM clients) c
      `,
      { type: QueryTypes.SELECT, plain: true }
    );

    // If your dialect returns strings for COUNT/SUM, coerce to numbers:
    return {
      total_users: Number(row.total_users),
      total_clients: Number(row.total_clients),
      active_users: Number(row.active_users),
      active_clients: Number(row.active_clients),
    };
  } catch (error) {
    console.log("Error in clientRepository - getDashboardCount:", error);
    logger.error("Error in clientRepository - getDashboardCount:", error);
    throw error; // bubble up so callers can handle it
  }
};

module.exports = {
  createClient,
  getClient,
  getAllClient,
  updateClient,
  deleteClient,
  getDashboardCount
};
