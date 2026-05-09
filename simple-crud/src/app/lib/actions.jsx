import { revalidatePath } from "next/cache";

export const deleteUser = async (userId) => {
    'use server'
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'DELETE'
    });
    const data = await res.json();
    console.log("Delete Result:", data);
    if (data.deletedCount > 0) {
        revalidatePath('/users');
    }
    // todo revalidate
    return data;
};

export const createUserAction = async (formData) => {
    'use server'
    const newUser = Object.fromEntries(formData.entries());
    const res = await fetch("http://127.0.0.1:5000/users", {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newUser),
    });
    const data = await res.json();
    console.log("data after post", data);
    if(data.insertedId){
        revalidatePath('/users');
    };
    return data;
};