import Note from "../schemas/notes";

export const getAllNotes = async () => {
  return await Note.find();
};

export const patchNote = async (id: string, data: Partial<typeof Note>) => {
  return await Note.findByIdAndUpdate(id, { $set: data }, { new: true });
};

export const putNote = async (id: string, data: typeof Note) => {
  return await Note.findByIdAndUpdate(id, data, { new: true, overwrite: true });
};

export const postNote = async (data: typeof Note) => {
  return await Note.create(data);
};

export const deleteNote = async (id: string) => {
  return await Note.findByIdAndDelete(id);
};
