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

export const getSearchedProducts = async (search) => {
    try {
        return (await axios.get(baseUrl + "search/" + search)).data
    } catch (err) {
        console.log(err);   
    }
}

export const getCart = async () => {
    try {
        return (await axios.get(baseUrl + "cart")).data
    } catch (error) {
        console.log(error);
    }
}

export const addToCart = async (prodId,qty) => {
    const newItem = {prodId,qty}
    try {
        return (await axios.post(baseUrl + "cart", newItem)).data
    } catch (error) {
        console.log(error);
    }
}