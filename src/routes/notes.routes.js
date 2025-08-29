import { Router } from "express";
import { validate } from "../middlewares/validator.middleware.js";
import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";
import {
  getAll,
  createNote,
  getNoteById,
  updateNote,
  deleteNote,
} from "../controllers/note.controllers.js";
import { UserRolesEnum } from "../utils/constants.js";
import { createNotesValidator, updateNoteValidator } from "../validators/index.js";

const router = Router();

router.use(verifyJWT);

// ----------------- Notes Routes ----------------- //

// GET → List all notes for a project
// POST → Create a new note (Admin only)
router
  .route("/:projectId")
  .get(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
      UserRolesEnum.MEMBER,
    ]),
    validate,
    getAll,
  )
  .post(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    createNotesValidator(),
    validate,
    createNote,
  );

// GET → Get a specific note by ID
router
  .route("/:projectId/n/:noteId")
  .get(
    validateProjectPermission([
      UserRolesEnum.ADMIN,
      UserRolesEnum.PROJECT_ADMIN,
      UserRolesEnum.MEMBER,
    ]),
    validate,
    getNoteById,
  );

// PUT → Update a note (Admin only)
// DELETE → Delete a note (Admin only)
router
  .route("/:projectId/n/:noteId")
  .put(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    updateNoteValidator(),
    validate,
    updateNote,
  )
  .delete(
    validateProjectPermission([UserRolesEnum.ADMIN]),
    validate,
    deleteNote,
  );

export default router;