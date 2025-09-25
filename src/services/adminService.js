import axios from "axios";

const API_URL = "https://api.yoursite.com/admin";

const getUsers = () => axios.get(`${API_URL}/users`);
const getNGOs = () => axios.get(`${API_URL}/ngos`);
const getDonations = () => axios.get(`${API_URL}/donations`);

export default { getUsers, getNGOs, getDonations };
