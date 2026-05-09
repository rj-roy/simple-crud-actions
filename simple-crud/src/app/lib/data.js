export const getUsers = async () => {
    try {
        const res = await fetch("http://localhost:5000/users")
        if (!res.ok) {
            throw new error(`http error`)
        }
        const data = await res.json();
        return data;
    } catch (error) {
        //
    }
};

export const getUsersDetails = async (userId) => {
    try {
        const res = await fetch(`http://localhost:5000/users/${userId}`);
        if (!res.ok) {
            throw new error(`http error ${res.status}`)
        }
        const data = await res.json();
        return data;
    } catch(error){
        //
    }
};