import axios from "axios";

const API_URL = "https://api.yoursite.com/ngo";

const getRequests = () => axios.get(`${API_URL}/requests`);
const getWishlist = () => axios.get(`${API_URL}/wishlist`);

export default { getRequests, getWishlist };
