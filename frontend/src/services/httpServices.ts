import axios from "axios";

const BASE_URL = "http://localhost:8080";

const app = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
});


const http = {
    get: app.get,
    post: app.post,
    put: app.put,
    delete: app.delete
}

export default http;
