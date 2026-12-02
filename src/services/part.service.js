
import api from "./api";

export const createPart = async (payload) => {
    const { data: apiResponse } = await api.post("/parts", payload);

    return apiResponse;
};

export const editPart = async (partId, payload) => {
    const { data: apiResponse } = await api.put(`/parts/${partId}`, payload);

    return apiResponse;
};

export const retrievePart = async (partId) => {
    const { data: apiResponse } = await api.get(`/parts/${partId}`);

    return apiResponse;
};

// Retrieve revision history for a part
export const retrievePartHistory = async (partId) => {
    const { data: apiResponse } = await api.get(
        `/parts/${partId}/history`
    );

    return apiResponse;
};

export const retrieveAllParts = async () => {
    const { data: apiResponse } = await api.get("/parts/all");

    return apiResponse;
};

export const removePart = async (partId) => {
    const { data: apiResponse } = await api.delete(`/parts/${partId}`);

    return apiResponse;
};
