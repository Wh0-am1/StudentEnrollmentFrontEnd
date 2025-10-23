import axios from "axios";

export async function AxiosFetch(method, url, data, options) {
    const body = data ?? {};
    const Header = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("userCredential")}`,
            ...options,
        },
    };
    const bodyHeader =
        method == "get" || method == "delete" ? [Header] : [body, Header];

    return axios[method](import.meta.env.VITE_PARENT_URL + url, ...bodyHeader);
}
