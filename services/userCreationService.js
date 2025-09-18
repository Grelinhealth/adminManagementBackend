const userCreationRepository = require("../repository/userCreationRepository");
const userLoginRepository = require("../repository/userLoginRepository");
const userRoleMapRepository = require("../repository/userRoleMapRepositry");
const userEntitlementMapRepository = require("../repository/userEntitlementMapRepository");
const entitlementRepositry = require("../repository/entitlementRepositry");
const roleRepository = require("../repository/rolesRepositry");
const logger = require("../config/loggerApi.js");

const createUser = async (userDetails) => {
  try {
    // 1. Create User
    const userInfo = {
      full_name: userDetails.name,
      email_id: userDetails.email,
      mobile_number: userDetails.phone,
      status: userDetails.status,
      client_id: userDetails.clientId,
      role: userDetails.role,
      // Don't set client_id here if multi-client, see below
    };
    const user = await userCreationRepository.createUser(userInfo);

    // 2. User login credentials
    const loginInfo = {
      user_id: user.id,
      user_name: userDetails.username,
      password: userDetails.password, // Make sure password is hashed before saving!
    };
    const userLogin = await userLoginRepository.createUser(loginInfo);

    // 3. User-role mapping
    const role_id = await getRoleIdFromName(userDetails.role);
    await userRoleMapRepository.createUserRoleMap({
      user_login_id: userLogin.id,
      role_id: role_id,
      is_active: userDetails.status === "Active",
    });
    // 4. User entitlement mapping (dashboard permissions)
    // Map dashboardAccess keys to entitlement IDs from your entitlements table
    const dashboardEntitlements = {
      codingSystem: 1,
      eligibilitySystem: 2,
      credentialingSystem: 3,
      rcaSystems: 4,
      claimSystem: 5,
      Admin:6,
    };
    for (const [key, value] of Object.entries(userDetails.dashboardAccess)) {
      if (value && dashboardEntitlements[key]) {
        await userEntitlementMapRepository.createUserEntitlementMap({
          user_id: user.id,
          entitlement_id: dashboardEntitlements[key],
          is_active: true,
        });
      }
    }
    return { success: true, userId: user.id };
  } catch (error) {
    logger.error("Error in userCreationService - createUser", error);
    throw error;
  }
};

// Helper function to get role_id
async function getRoleIdFromName(roleName) {
  const role = await roleRepository.getrole(roleName);
  if (!role) throw new Error(`Role not found: ${roleName}`);
  return role;
}

// Fetch existing user by id
const getUser = async (id) => {
  try {
    const users = await userCreationRepository.getUser(id);
    const entitlements = await entitlementRepositry.getAllEntitlement();

    // Map for quick lookup: id -> entitlement_name
    const entitlementMap = {};
    entitlements.forEach((ent) => {
      entitlementMap[ent.id] = ent.entitlement_name;
    });

    // List of entitlement keys needed in dashboardAccess
    const dashboardEntitlements = [
      "codindSystem", // typo in your data, should probably be "codingSystem"
      "eligibilitySystem",
      "credentialingSystem",
      "rcaSystems",
      "claimSystem",
      "Admin",
    ];

    // Helper to format keys for dashboardAccess
    const formatKey = (name) => {
      if (name === "codindSystem") return "codingSystem"; // fix typo if needed
      return name;
    };

    const formattedUsers = [users].map((userArr) => {
      const user = userArr.dataValues; // as your sample is [[{user}]]
      const userEntIds = user.user_entitlement_mappings.map(
        (e) => e.entitlement_id
      );

      // Build dashboardAccess object
      const dashboardAccess = {};
      dashboardEntitlements.forEach((entName) => {
        // Get entitlement id from name
        const entId = Object.keys(entitlementMap).find(
          (key) => entitlementMap[key] === entName
        );
        dashboardAccess[formatKey(entName)] = userEntIds.includes(
          Number(entId)
        );
      });

      return {
        name: user.full_name,
        email: user.email_id,
        phone: user.mobile_number,
        role: user.role,
        id: user.id,
        status: user.status,
        cl_id: user.client_id,
        clientId: user.client.org_name,
        username: user.user_login_details[0]?.user_name || user.email_id,
        dashboardAccess,
      };
    });
    return formattedUsers[0];
  } catch (error) {
    logger.error("Error occured in getUser service:", error);
  }
};

// Fetch all user
const getAllUser = async () => {
  try {
    const users = await userCreationRepository.getAllUsers();
    const entitlements = await entitlementRepositry.getAllEntitlement();

    // Map for quick lookup: id -> entitlement_name
    const entitlementMap = {};
    entitlements.forEach((ent) => {
      entitlementMap[ent.id] = ent.entitlement_name;
    });

    // List of entitlement keys needed in dashboardAccess
    const dashboardEntitlements = [
      "codindSystem", // typo in your data, should probably be "codingSystem"
      "eligibilitySystem",
      "credentialingSystem",
      "rcaSystems",
      "claimSystem",
      "Admin",
    ];

    // Helper to format keys for dashboardAccess
    const formatKey = (name) => {
      if (name === "codindSystem") return "codingSystem"; // fix typo if needed
      return name;
    };

    const formattedUsers = users.map((userArr) => {
      const user = userArr.dataValues; // as your sample is [[{user}]]
      const userEntIds = user.user_entitlement_mappings.map(
        (e) => e.entitlement_id
      );

      // Build dashboardAccess object
      const dashboardAccess = {};
      dashboardEntitlements.forEach((entName) => {
        // Get entitlement id from name
        const entId = Object.keys(entitlementMap).find(
          (key) => entitlementMap[key] === entName
        );
        dashboardAccess[formatKey(entName)] = userEntIds.includes(
          Number(entId)
        );
      });

      return {
        name: user.full_name,
        email: user.email_id,
        phone: user.mobile_number,
        role: user.role,
        id: user.id,
        status: user.status,
        cl_id: user.client_id,
        clientId: user.client?.org_name,
        username: user.user_login_details[0]?.user_name || user.email_id,
        dashboardAccess,
      };
    });
    return formattedUsers;
  } catch (error) {
    logger.error("Error occured in getAllUsers service:", error);
  }
};

// Update existing user by id
const updateUser = async (id, details) => {
  try {
    // 0) Ensure user exists
    const existingUser = await userCreationRepository.getById(id);
    if (!existingUser) throw new Error(`User ${id} not found`);

    // 1) Update user basic info (partial)
    const userUpdate = {};
    if ("name" in details) userUpdate.full_name = details.name;
    if ("email" in details) userUpdate.email_id = details.email;
    if ("phone" in details) userUpdate.mobile_number = details.phone;
    if ("status" in details) userUpdate.status = details.status;
    if ("role" in details) userUpdate.role = details.role;

    if (Object.keys(userUpdate).length > 0) {
      await userCreationRepository.updateUser(id, userUpdate);
    }

    // 2) DELETE ALL existing role mappings, then CREATE new one (if role provided)
    const statusIsActive =
      "status" in details ? details.status === "Active" : true;

    // If your schema stores role mapping by user_login_id instead of user_id,
    // replace the next line with: await userRoleMapRepository.deleteByUserLoginId(id)
    await userRoleMapRepository.deleteByUserId(id);

    if ("role" in details && details.role) {
      const newRoleId = await getRoleIdFromName(details.role);

      // If your schema needs user_login_id, pass that here instead of user_id.
      await userRoleMapRepository.createUserRoleMap({
        user_id: id, // <-- switch to user_login_id if your table expects it
        role_id: newRoleId,
        is_active: statusIsActive,
      });
    }

    // 3) DELETE ALL existing entitlements, then CREATE new ones from dashboardAccess
    await userEntitlementMapRepository.deleteEntitlementRole(id);

    if ("dashboardAccess" in details && details.dashboardAccess) {
      const dashboardEntitlements = {
        codingSystem: 1,
        eligibilitySystem: 2,
        credentialingSystem: 3,
        rcaSystems: 4,
        claimSystem: 5,
        Admin:6,
      };

      for (const [key, enabled] of Object.entries(details.dashboardAccess)) {
        const entId = dashboardEntitlements[key];
        if (enabled && entId) {
          await userEntitlementMapRepository.createUserEntitlementMap({
            user_id: id,
            entitlement_id: entId,
            is_active: true,
          });
        }
      }
    }
    return { success: true, userId: id };
  } catch (error) {
    console.log(error);
    logger.error("Error occurred in updateUser service:", error);
    throw error;
  }
};

// Delete existing user by id
const deleteUser = async (id) => {
  try {
    const existingUser = await userCreationRepository.getUser(id);
    if (!existingUser) {
      throw new Error("User not found");
    }
    return await UserRepository.deleteUsers(id);
  } catch (error) {
    logger.error("Error occured in deleteUser service:", error);
  }
};

logger.silly("Exit UserService.js");

module.exports = {
  createUser,
  updateUser,
  getUser,
  getAllUser,
  deleteUser,
};
