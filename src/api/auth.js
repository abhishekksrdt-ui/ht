import axios from "axios";

const AUTH_URL = "http://10.8.20.56:9010"

export const loginApi = async(userDetailsId, password) => {
    const res = await axios.post(`${AUTH_URL}/userDetails/userLogin`, {userDetailsId, password})
        return res.data;
}