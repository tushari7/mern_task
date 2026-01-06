import instance from "./instance";

export const register = async (data) => {
  return await instance.post('/register', data);
}


export const uploadDocument = async (file, fileName, fileType) => {
  const form = new FormData();

  form.append("doc", file);
  form.append("fileName", fileName);
  form.append("fileType", fileType);

  return instance.post("/upload-doc", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};