
import api from './api';

// Register a new user
export const createUser = async (payload) => {
    const { data: apiResponse } = await api.post(
        '/auth/register',
        payload
    );

    return apiResponse;
};

// Login user
export const loginUser = async (payload) => {
    const { data: apiResponse } = await api.post(
        '/auth/login',
        payload
    );

    return apiResponse;
};

// Retrieve currently logged-in user
export const retrieveCurrentUser = async () => {
    const { data: apiResponse } = await api.get('/auth/me');

    return apiResponse;
};

// Retrieve user by ID
export const retrieveUser = async (userId) => {
    const { data: apiResponse } = await api.get(
        `/auth/${userId}`
    );

    return apiResponse;
};

// Retrieve all users
export const retrieveAllUsers = async () => {
    const { data: apiResponse } = await api.get('/auth/all');

    return apiResponse;
};

// Update user
export const editUser = async (userId, payload) => {
    const { data: apiResponse } = await api.put(
        `/auth/${userId}`,
        payload
    );

    return apiResponse;
};

// Delete user
export const removeUser = async (userId) => {
    const { data: apiResponse } = await api.delete(
        `/auth/${userId}`
    );

    return apiResponse;
};
