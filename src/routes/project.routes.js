import { Router } from "express";
import {
  createProject,
  updateProject,
  deleteProject,
  addProjectMember,
  getAllProjectMembers,
  updateRoleMember,
  getProjectById,
  deleteMember,
  getProjects,
} from "../controllers/project.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
  addMembertoProjectValidator,
  createProjectValidator,
} from "../validators/index.js";

import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";

import { AvailableUserRole, UserRolesEnum } from "../utils/constants.js";

const router = Router();

router.use(verifyJWT);

/**
 * ============================================
 * Project Routes
 * ============================================
 */

// GET /projects → Get all projects of the logged-in user
// POST /projects → Create a new project
router
  .route("/")
  .get(getProjects) // List projects the user is part of
  .post(createProjectValidator(), validate, createProject); // Create new project with validation

// GET /projects/:projectId → Get project details (any member can view)
// PUT /projects/:projectId → Update project (Admins only)
// DELETE /projects/:projectId → Delete project (Admins only)
router
  .route("/:projectId")
  .get(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
      UserRolesEnum.MEMBER,
    ]), // Allow any project member
    validate,
    getProjectById,
  )
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]), // Admin only
    createProjectValidator(),
    validate,
    updateProject,
  )
  .delete(
    validateProjectPermission([UserRolesEnum.ADMIN]), // Admin only
    deleteProject,
  );

/**
 * ============================================
 * Project Members Routes
 * ============================================
 */

// GET /projects/:projectId/members → List all members of a project
// POST /projects/:projectId/members → Add a new member (Admins only)
router
  .route("/:projectId/members")
  .get(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
      UserRolesEnum.MEMBER,
    ]),
    validate,
    getAllProjectMembers,
  )
  .post(
    validateProjectPermission([UserRolesEnum.ADMIN]), // Admin only
    addMembertoProjectValidator(),
    validate,
    addProjectMember,
  );

// PUT /projects/:projectId/members/:userId → Update a member’s role (Admins only)
// DELETE /projects/:projectId/members/:userId → Remove a member (Admins only)
router
  .route("/:projectId/members/:userId")
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]), // Admin only
    validate,
    updateRoleMember,
  )
  .delete(
    validateProjectPermission([UserRolesEnum.ADMIN]), // Admin only
    validate,
    deleteMember,
  );

export default router;
