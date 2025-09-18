const logger = require("../config/loggerApi.js");
const clientService = require("../services/clientService");

const createClient = async (req, res) => {
  try {
    const client = await clientService.createClient(req.body);
    logger.debug(
      "Http request recieved to createClientController and it is redirected to clientService"
    );
    res.status(200).json(client);
  } catch (error) {
    logger.error("Error in clientController - createClient:", error);
  }
};

const getClient = async (req, res) => {
  try {
    const client = await clientService.getClient(req.params.id);
    logger.debug(
      "Http request recieved to getClientController and it is redirected to clientService"
    );
    res.status(200).json(client);
  } catch (error) {
    logger.error("Error in clientController - getClient:", error);
  }
};

const getAllClient = async (req, res) => {
  try {
    const clients = await clientService.getAllClient();
    logger.debug(
      "Http request recieved to getAllClientController and it is redirected to clientService"
    );
    res.status(200).json(clients);
  } catch (error) {
    logger.error("Error in clientController - getAllClient:", error);
  }
};

const updateClient = async (req, res) => {
  try {
    const client = await clientService.updateClient(req.params.id, req.body);
    logger.debug(
      "Http request recieved to updateClientController and it is redirected to clientService"
    );
    res.status(200).json(client);
  } catch (error) {
    logger.error("Error in clientController - updateClient:", error);
  }
};

const deleteClient = async (req, res) => {
  try {
    const client = await clientService.deleteClient(req.params.id);
    logger.debug(
      "Http request recieved to deleteClientController and it is redirected to clientService"
    );
    res.status(200).json(client);
  } catch (error) {
    logger.error("Error in clientController - deleteClient:", error);
  }
};

const dashboardCount = async (req, res) => {
  try {
    const count = await clientService.getDashboardCount();
    logger.debug(
      "Http request recieved to dashboardCountController and it is redirected to clientService"
    );
    res.status(200).json(count);
  } catch (error) {
    logger.error("Error in clientController - dashboardCount:", error);
  }
};

module.exports = {
  createClient,
  getClient,
  getAllClient,
  updateClient,
  deleteClient,
  dashboardCount
};