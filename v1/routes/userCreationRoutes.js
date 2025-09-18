
const express = require("express");
// Controller
const { authJwt, apprequestValidation } = require("../../middleware");
const userController = require("../../controllers/userCreationController");

const router = express.Router();

router.post(
  "/create",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  userController.createUser
);

router.get(
  "/fetchAll",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  userController.getAllUser
);

router.put(
  "/update/:id",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  userController.updateuser
);

router.get(
  "/:id",
  // [apprequestValidation.loginValidation, apprequestValidation.checkRules],
  userController.getUser
);



module.exports = router;