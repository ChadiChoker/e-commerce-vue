import api from "./api";

export const phoneService = {
    addPhone(phoneData) {
        return api.post('/addPhone', phoneData)
            .then(response => response.data)
            .catch(error => {
                console.error("Error adding phone:", error);
                throw error.response?.data || "Failed to add phone";
            });
    },

    addImage(phoneId, formData) {
        return api.post(`/addImage/${phoneId}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
        .then(response => response.data)
        .catch(error => {
            console.error("Error uploading image:", error);
            throw error.response?.data || "Failed to upload image";
        });
    },

    getPhones() {
        return api.get('/getPhones') 
            .then(response => response.data)
            .catch(error => {
                console.error("Error fetching phones:", error);
                throw error.response?.data || "Failed to fetch phones";
            });
    }
    
};