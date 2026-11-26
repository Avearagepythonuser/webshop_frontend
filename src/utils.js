import axios from "axios";

const baseUrl = "http://localhost:8000/"

export const getCategories = async () => {
    try {
        return (await axios.get(baseUrl + "categories")).data
    } catch (error) {
        console.log(error);
    }
}

export const getProducts = async (id) => {
    try {
        return (await axios.get(baseUrl + `products/${id ? id : ""}`)).data
    } catch (error) {
        console.log(error);
    }
}