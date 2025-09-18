const { access } = require("fs");
const logger = require("../config/loggerApi.js");
const clientRepository = require("../repository/clientRepository.js");

const createClient = async (clientDetails) => {
  try {
    let info = {
      org_name: clientDetails.organization,
      contact_person: clientDetails.contact,
      mobile_number: clientDetails.phone,
      email_id: clientDetails.email,
      category: clientDetails.category,
      address: clientDetails.address,
      notes: clientDetails.notes,
      access_period: clientDetails.accessPeriod,
      status: clientDetails.status,
    };
    const client = await clientRepository.createClient(info);
    logger.debug(
      "Http request recieved to createClientService and it is redirected to clientRepository"
    );
    return client;
  } catch (error) {
    logger.error("Error in clientService - createClient:", error);
  }
};

const getClient = async (id) => {
  try {
    const client = await clientRepository.getClient(id);
    logger.debug(
      "Http request recieved to getClientService and it is redirected to clientRepository"
    );
    return client;
  } catch (error) {
    logger.error("Error in clientService - getClient:", error);
  }
};

const getAllClient = async () => {
  try {
    const clients = await clientRepository.getAllClient();
    logger.debug(
      "Http request recieved to getAllClientService and it is redirected to clientRepository"
    );
    return clients;
  } catch (error) {
    logger.error("Error in clientService - getAllClient:", error);
  }
};

const updateClient = async (id, client) => {
  try {
    let info ={
      org_name: client.organization,
      contact_person: client.contact,
      mobile_number: client.phone,
      email_id: client.email,
      category: client.category,
      address: client.address,
      notes: client.notes,
      access_period: client.accessPeriod,
      status: client.status,
    }
    const result = await clientRepository.updateClient(id, info);

    logger.debug(
      "Http request recieved to updateClientService and it is redirected to clientRepository"
    );
    return result;
  } catch (error) {
    logger.error("Error in clientService - updateClient:", error);
  }
};

const deleteClient = async (id) => {
  try {
    const client = await clientRepository.deleteClient(id);
    logger.debug(
      "Http request recieved to deleteClientService and it is redirected to clientRepository"
    );
    return client;
  } catch (error) {
    logger.error("Error in clientService - deleteClient:", error);
  }
};

const getDashboardCount = async () => {
  try {
    const count = await clientRepository.getDashboardCount();
    logger.debug(
      "Http request recieved to getDashboardCountService and it is redirected to clientRepository"
    );

const dashboardData = [
  {
    title: "Total Users",
    value: count.total_users,
    icon: "Users",
    description: "Total registered users",
  },
  {
    title: "Total Clients",
    value: count.total_clients,
    icon: "Building2",
    description: "Total client organizations",
  },
  {
    title: "Active Users",
    value: count.active_users,
    icon: "UserCheck",
    description: "Currently active users",
  },
  {
    title: "Active Clients",
    value: count.active_clients,
    icon: "Building",
    description: "Currently active clients",
  },
];
    return dashboardData;
  } catch (error) {
    logger.error("Error in clientService - getDashboardCount:", error);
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