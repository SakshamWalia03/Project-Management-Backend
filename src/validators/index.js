import { body } from "express-validator";
import { AvailableUserRole, AvailableTaskStatus } from "../utils/constants.js";

const userRegisterValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLowercase()
      .withMessage("Username must be in lower case")
      .isLength({ min: 3 })
      .withMessage("Username must be at least 3 characters long"),
    body("password").trim().notEmpty().withMessage("Password is required"),
    body("fullName").optional().trim(),
  ];
};

const userLoginValidator = () => {
  return [
    body("email").optional().isEmail().withMessage("Email is invalid"),
    body("password").notEmpty().withMessage("Password is required"),
  ];
};

const userChangeCurrentPasswordValidator = () => {
  return [
    body("oldPassword").notEmpty().withMessage("Old password is required"),
    body("newPassword").notEmpty().withMessage("New password is required"),
  ];
};

const userForgotPasswordValidator = () => {
  return [
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),
  ];
};

const userResetForgotPasswordValidator = () => {
  return [body("newPassword").notEmpty().withMessage("Password is required")];
};

const createProjectValidator = () => {
  return [
    body("name").notEmpty().withMessage("Name is required"),
    body("description").optional(),
  ];
};

const addMembertoProjectValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),
    body("role")
      .notEmpty()
      .withMessage("Role is required")
      .isIn(AvailableUserRole)
      .withMessage("Role is invalid"),
  ];
};

const createTaskValidator = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("Title is required")
      .isString()
      .withMessage("Title must be a string")
      .trim(),

    body("description")
      .optional()
      .isString()
      .withMessage("Description must be a string")
      .trim(),

    body("assignedTo")
      .optional()
      .isString()
      .withMessage("AssignedTo must be a string")
      .trim(),

    body("status")
      .trim()
      .optional()
      .isIn(AvailableTaskStatus)
      .withMessage(`Status must be one of: ${AvailableTaskStatus.join(", ")}`),
  ];
};

const updateTaskValidator = () => {
  return [
    body("title")
      .optional()
      .notEmpty()
      .withMessage("Title is required")
      .isString()
      .withMessage("Title must be a string")
      .trim(),

    body("description")
      .trim()
      .optional()
      .isString()
      .withMessage("Description must be a string"),

    body("assignedTo")
      .trim()
      .optional()
      .isString()
      .withMessage("AssignedTo must be a string"),

    body("status")
      .trim()
      .optional()
      .isIn(AvailableTaskStatus)
      .withMessage(`Status must be one of: ${AvailableTaskStatus.join(", ")}`),
  ];
};

const createSubTaskValidator = () => {
  return [
    body("title")
      .notEmpty()
      .withMessage("title is required")
      .isString()
      .withMessage("title must be a string"),
    body("isCompleted")
      .optional()
      .isBoolean()
      .withMessage("isCompleted should be boolean"),
  ];
};

const updateSubTaskValidator = () => {
  return [
    body("title")
      .optional()
      .isString()
      .withMessage("title must be a string"),
    body("isCompleted")
      .optional()
      .isBoolean()
      .withMessage("isCompleted should be boolean"),
  ];
};

const createNotesValidator = () => {
  return [
    body("content")
      .notEmpty()
      .withMessage("content is required")
      .isString()
      .withMessage("content must be a string"),
  ];
};

const updateNoteValidator = () => {
  return [
    body("content")
      .notEmpty()
      .withMessage("content is required")
      .isString()
      .withMessage("content must be a string"),
  ];
};

export {
  userRegisterValidator,
  userLoginValidator,
  userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
  createProjectValidator,
  addMembertoProjectValidator,
  createTaskValidator,
  updateTaskValidator,
  createSubTaskValidator,
  updateSubTaskValidator,
  createNotesValidator,
  updateNoteValidator,
};
