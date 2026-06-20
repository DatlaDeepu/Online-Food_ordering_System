import axios from "axios";

const API_URL = "http://localhost:8080/foods";

export const getFoods = () => {
    return axios.get(API_URL);
};