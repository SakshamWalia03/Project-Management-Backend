import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ProjectNote } from "../models/note.models.js";

// Get all notes for a specific project
const getAll = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  const notes = await ProjectNote.find({ project: projectId })
    .populate("project", "name description")
    .populate("createdBy", "username fullName avatar");

  if (!notes || notes.length === 0) {
    throw new ApiError(404, "No project notes found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { notes }, "List of notes retrieved successfully"),
    );
});

// Create a new note for a specific project
const createNote = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { content } = req.body;

  let note = await ProjectNote.create({
    project: projectId,
    createdBy: req.user._id,
    content,
  });

  if (!note) {
    throw new ApiError(400, "Failed to create note");
  }

  note = await ProjectNote.findById(note._id)
    .populate("project", "name description")
    .populate("createdBy", "username fullName avatar");

  return res
    .status(201)
    .json(new ApiResponse(201, { data: note }, "Note created successfully"));
});

// Get a single note by its ID for a specific project
const getNoteById = asyncHandler(async (req, res) => {
  const { projectId, noteId } = req.params;

  const note = await ProjectNote.findOne({ _id: noteId, project: projectId })
    .populate("project", "name description")
    .populate("createdBy", "username fullName avatar");

  if (!note) {
    throw new ApiError(404, "Project note not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, { note }, "Project note retrieved successfully"),
    );
});

// Update the content of a note by its ID for a specific project
const updateNote = asyncHandler(async (req, res) => {
  const { projectId, noteId } = req.params;
  const { content } = req.body;

  const note = await ProjectNote.findOneAndUpdate(
    { _id: noteId, project: projectId },
    { content },
    { new: true },
  )
    .populate("project", "name description")
    .populate("createdBy", "username fullName avatar");

  if (!note) {
    throw new ApiError(404, "Project note not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, { data: note }, "Note updated successfully"));
});

// Delete a note by its ID for a specific project
const deleteNote = asyncHandler(async (req, res) => {
  const { projectId, noteId } = req.params;

  const note = await ProjectNote.findOneAndDelete({
    _id: noteId,
    project: projectId,
  });

  if (!note) {
    throw new ApiError(404, "Project note not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Note deleted successfully"));
});

export { getAll, createNote, getNoteById, updateNote, deleteNote };
