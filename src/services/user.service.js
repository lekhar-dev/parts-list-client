
import api from "./api";

export const createUser = async (payload) => {
    const { data: apiResponse } = await api.post("/users", payload);

    return apiResponse;
};

export const loginUser = async (payload) => {
    const { data: apiResponse } = await api.post("/users/login", payload);

    return apiResponse;
};

export const retrieveUser = async (userId) => {
    const { data: apiResponse } = await api.get(`/users/${userId}`);

    return apiResponse;
};

export const retrieveAllUsers = async () => {
    const { data: apiResponse } = await api.get("/users/all");

    return apiResponse;
};

export const editUser = async (userId, payload) => {
    const { data: apiResponse } = await api.put(`/users/${userId}`, payload);

    return apiResponse;
};

export const removeUser = async (userId) => {
    const { data: apiResponse } = await api.delete(`/users/${userId}`);

    return apiResponse;
};
