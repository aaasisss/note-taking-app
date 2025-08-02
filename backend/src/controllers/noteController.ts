import { Request, Response } from "express";
import Note from "../schemas/notes";
import { internalError, notFoundError } from "../middlewares/errorHandler";
import * as noteService from "../services/noteService";

export const getNotes = async (req: Request, res: Response) => {
  try {
    const notes = await noteService.getAllNotes();
    res.status(200).json(notes);
  } catch (error) {
    internalError(res, error);
  }
};

export const postNote = async (req: Request, res: Response) => {
  try {
    const note = await noteService.postNote(req.body);

    res.status(201).json(note);
  } catch (error) {
    internalError(res, error);
  }
};

export const patchNote = async (req: Request, res: Response) => {
  try {
    const note = await noteService.patchNote(req.params.id, req.body);

    if (!note) {
      notFoundError(res, "could not find note.");
      return;
    }

    res.status(200).json(note);
  } catch (error) {
    internalError(res, error);
  }
};

export const putNote = async (req: Request, res: Response) => {
  try {
    const note = await noteService.putNote(req.params.id, req.body);

    if (!note) {
      notFoundError(res, "could not find note.");
      return;
    }

    res.status(200).json(note);
  } catch (error) {
    internalError(res, error);
  }
};

export const deleteNote = async (req: Request, res: Response) => {
  try {
    const note = await noteService.deleteNote(req.params.id);

    if (!note) {
      notFoundError(res, "could not find note.");
      return;
    }

    res.sendStatus(200);
  } catch (error) {
    internalError(res, error);
  }
};

export const getNoteById = async (req: Request, res: Response) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      notFoundError(res, "could not find note.");
      return;
    }

    res.status(200).json(note);
  } catch (error) {
    internalError(res, error);
  }
};
