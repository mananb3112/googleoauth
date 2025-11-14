// validators/userValidator.js
const { body, validationResult } = require("express-validator");

function validationResultHandler(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}
const businessTypeValidator = [
  body("businessType")
    .notEmpty()
    .withMessage("Business type is required")
    .isIn(["retailer", "seller"])
    .withMessage("Invalid business type"),
  validationResultHandler,
];

const businessDetailsValidator = [
  body("businessName")
    .notEmpty()
    .withMessage("Business Name is required"),
  body("ownerName") 
    .notEmpty()
    .withMessage("Owner Name is required"),
  body("category")  
    .notEmpty()
    .withMessage("Category is required"),
  body("address")
    .notEmpty()
    .withMessage("Address is required"),
  body("pincode")
    .notEmpty()
    .withMessage("Pincode is required")
    .isLength({ min: 6, max: 6 })
    .withMessage("Pincode must be 6 digits"),
  body("city")
    .notEmpty()
    .withMessage("City is required"),
  body("language")
    .notEmpty()
    .withMessage("Language is required"),
  body("currency")
    .notEmpty()
    .withMessage("Currency is required"),
  body("gstin")
    .optional()
    .isLength({ min: 15, max: 15 })
    .withMessage("GSTIN must be 15 characters"),
  validationResultHandler,
];

module.exports = {
  businessTypeValidator,
  businessDetailsValidator,
}
