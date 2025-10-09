import axios from "axios";

export async function fileUpload(data) {
  const formData = new FormData();
  formData.append("profile", data[0]);
  const response = await axios.post(
    "http://localhost:3001/api/user/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userCredential")}`,
        setContentType: "multipart/form-data",
      },
    },
  );

  console.log(response.data);
}
