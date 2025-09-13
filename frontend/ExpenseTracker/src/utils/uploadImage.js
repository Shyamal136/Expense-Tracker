// import ProfilePhoto from "../components/Inputs/ProfilePhoto";
import { API_PATHS } from "./apiPaths";
import axiosInstance from "./axiosInstance";

const uploadImage = async (imageFile) => {
    const formdata = new FormData();
    formdata.append('image', imageFile);

    try {

        
        const response = await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formdata, {
            headers: {
                'Content-Type': 'multipart/form-data',  // set header for file upload
            },
        });
        // console.log("Upload API response:", response.data);
        return response.data;   //Return response data
    } catch (error) {
        console.error('Error upload image: ', error);
        throw error;    // rethrow error for handling
    }
    
};
export default uploadImage;