/**
 * Interacts with database using sequelize in-built functions.
 * return the result(obtained from database) to the corresponding invoked function in services directory.
 */

const logger = require("../config/loggerApi.js");
const { db } = require("../models/index.js");

const userEntitlementMapModel = db.userEntitlementMapModel;

const createUserEntitlementMap = async (userEntitlementMap) => {
  try {
    return await userEntitlementMapModel.create(userEntitlementMap);
  } catch (error) {
    logger.error(
      "Error occure in createUserEntitlementMap DataAccessLayer:",
      error
    );
  }
};

const updateUserEntitlementMap = async (userEntitlementMap) => {
  try {
    return await userEntitlementMapModel.update(userEntitlementMap, {
      where: { user_id: userEntitlementMap.user_id },
    });
  } catch (error) {
    logger.error(
      "Error occure in updateUserEntitlementMap DataAccessLayer:",
      error
    );
  }
};

// Fetch existing service provider by id
const getEntitlementRole = async (userId) => {
  try {
    return await userEntitlementMapModel.findAll({
      where: { user_id: userId },
    });
  } catch (error) {
    logger.error("Error occure in getServiceProvider DataAccessLayer:", error);
  }
};

// Fetch all service providers
const getAllEntitlementRole = async () => {
  try {
    return await userEntitlementMapModel.findAll();
  } catch (error) {
    logger.error(
      "Error occure in getAllServiceProvider DataAccessLayer:",
      error
    );
  }
};

// Delete existing service provider by id
const deleteEntitlementRole = async (id) => {
  try {
    return await userEntitlementMapModel.destroy({ where: { user_id: id } });
  } catch (error) {
    logger.error(
      "Error occure in deleteServiceProvider DataAccessLayer:",
      error
    );
  }
};

module.exports = {
  createUserEntitlementMap,
  updateUserEntitlementMap,
  getEntitlementRole,
  getAllEntitlementRole,
  deleteEntitlementRole,
};
