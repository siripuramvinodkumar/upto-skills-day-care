import axios from "axios";

const API = "http://localhost:5000/api/v1/daycares";

export const deleteDaycare = async (id) => {
    const token = localStorage.getItem("token");

    const response = await axios.delete(`${API}/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const updateDaycare = async (id, data) => {
    const token = localStorage.getItem("token");

    const response = await axios.put(
        `http://localhost:5000/api/v1/daycares/${id}`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};