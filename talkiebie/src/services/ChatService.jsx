export const CreateRoom = async (id) => {
    try {
		const url=`${import.meta.env.VITE_PROD_API_URL}/api/chat/room/${id}/create`;
		
		const resp=await fetch(url,{credentials:"include"});
		const res=await resp.json();
		
		return res;
		
        /*const response = await axios.post(`/chat/room/${touser}`);

        return response.data;*/

    } catch (error) {
        console.error('Room creation error:', error);
        throw error;
    }
};