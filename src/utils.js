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

export const changeCartItem = async (prodId, qty) => {
    return (await axios.patch(baseUrl + "cart/" + prodId, {qty})).data
}

export const deleteItemFromCart = async (id) => {
    return (await axios.delete(baseUrl + "cart/" + id)).data
}

export const clearCart = async ()=> {
    return (await axios.delete(baseUrl + "cart/" )).data
}

export const getTotal = async () => {
    try {
        return (await axios.get(baseUrl + "cart/total")).data.totalPrice
    } catch (error) {
        console.log(error);
    }
}