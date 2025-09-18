const mapProviderDirectoryDetails = async (providerDirectoryDetails, decoded) => {
  try {
    const Records = await Promise.all(
      providerDirectoryDetails.map(async (details) => {
        const elligibilityArray = {
          user_login_id: decoded?.userId || 1,
          provider_name: details["Provider Name"],
          npi: details["NPI"],
          speciality: details["Speciality"],
          status: details["Status"],
          last_update: details["Last updated"],
          notes: details["Notes"],
          current_summary: details["Current Summary"],
          is_active: true,
          created_by: decoded?.username || "admin",
          modified_by: decoded?.username || "admin",
        };
        // Optional: simulate async work
        await Promise.resolve(); // or call another async function here
        return elligibilityArray;
      })
    );
    return Records;
  } catch (error) {
    logger.error("Error occured in mappers - mapElligibilityDetails", error);
  }
};

const mapProviderpayerMappingDetails = async (providerPayerMappingDetails, decoded) => {
  try {
    const Records = await Promise.all(
      providerPayerMappingDetails.map(async (details) => {
        const elligibilityArray = {
          user_login_id: decoded?.userId || 1,
          provider_name: details["Provider Name"],
          npi: details["NPI"],
          tax_id: details["Tax ID"],
          speciality: details["Speciality"],
          submission_date: details["Submission Date"],
          status_updated_date: details["Status Update Date"],
          payer_name: details["Payer Name"],
          payer_id: details["Payer ID"],
          network_type: details["Network Type"],
          application_sent_date: details["Application Date Sent"],
          application_status: details["Application Status"],
          effective_date: details["Effective Date"],
          notes: details["Notes"],
          is_contract_recieved: details["Is Contract Received"] == "Yes" ? true : false,
          is_active: true,
          created_by: decoded?.username || "admin",
          modified_by: decoded?.username || "admin",
        };
        // Optional: simulate async work
        await Promise.resolve(); // or call another async function here
        return elligibilityArray;
      })
    );
    return Records;
  } catch (error) {
    logger.error("Error occured in mappers - mapElligibilityDetails", error);
  }
};


const map = async (providerOnboardingDetails) => {
  try {
    const Records = await Promise.all(
      providerOnboardingDetails.map(async (details) => {
        const elligibilityArray = {
          user_login_id: details["User Login ID"],
          provider_name: details["Provider Name"],
          npi: details["NPI"],
          speciality: details["Speciality"],
          status: details["Status"],
          last_update: details["Last updated"],
          notes: details["Notes"],
          current_summary: details["Current Summary"],
          is_active: true,
          created_by: details["User Login ID"],
          modified_by: details["User Login ID"],
        };
        // Optional: simulate async work
        await Promise.resolve(); // or call another async function here
        return elligibilityArray;
      })
    );
    return Records;
  } catch (error) {
    logger.error("Error occured in mappers - mapElligibilityDetails", error);
  }
};

module.exports = {
  mapProviderDirectoryDetails,
  mapProviderpayerMappingDetails
};