
const express = require("express");
// Controller
const { authJwt, apprequestValidation } = require("../../middleware");
const clientController = require("../../controllers/clientController");
const router = express.Router();

router.post(
  "/creation",
  // [ apprequestValidation.checkRules],
  clientController.createClient
);

router.get(
  "/fetchAll",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  clientController.getAllClient
);

router.get(
  "/dashboardCount",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  clientController.dashboardCount
);

router.get(
  "/:id",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  clientController.getClient
);




module.exports = router;