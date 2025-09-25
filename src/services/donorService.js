import axios from "axios";

const API_URL = "https://api.yoursite.com/donor";

const getNGOs = () => axios.get(`${API_URL}/ngos`);
const createDonation = (donation) => axios.post(`${API_URL}/donations`, donation);

export default { getNGOs, createDonation };
