import { AxiosFetch } from "./commonAxios";

export async function fileUpload(data) {
    const formData = new FormData();
    formData.append("profile", data[0]);

    const options = {
        "Content-Type": "multipart/form-data",
    };
    const response = await AxiosFetch("post", "user/upload", formData, options);

    console.log(response.data);
}
