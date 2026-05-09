import { getUsersDetails } from "@/app/lib/data";

const DetailsP = async ({ params }) => {
    // const userPar = await para
    const { userId } = await params;
    const user = await getUsersDetails(userId)
    return (
        <div>
            <h1 className="text-white">{user.name}</h1>
        </div>
    );
};

export default DetailsP;