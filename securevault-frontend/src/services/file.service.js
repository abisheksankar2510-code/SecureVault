import axios from "axios";
import authHeader from "./auth-header";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/files`;

const uploadFile = (file) => {
  let formData = new FormData();
  formData.append("file", file);

  return axios.post(API_URL + "/upload", formData, {
    headers: {
      ...authHeader(),
      "Content-Type": "multipart/form-data",
    },
  });
};

const getUserFiles = () => {
  return axios.get(API_URL, { headers: authHeader() });
};

const getAllFiles = () => {
  return axios.get(API_URL + "/all", { headers: authHeader() });
};

const downloadFile = (id, filename) => {
  return axios.get(API_URL + `/download/${id}`, {
    headers: authHeader(),
    responseType: "blob",
  }).then((response) => {
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
  });
};

const deleteFile = (id) => {
  return axios.delete(API_URL + `/${id}`, { headers: authHeader() });
};

const FileService = {
  uploadFile,
  getUserFiles,
  getAllFiles,
  downloadFile,
  deleteFile
};

export default FileService;
