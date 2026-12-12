import { useEffect } from "react";
import { useGetBackendInfoMutation } from "#/redux/backend/backendApiSlice";

export const BackendInfoUpdater = () => {
    const [getBackendInfo] = useGetBackendInfoMutation();

    useEffect(() => {
        getBackendInfo().catch((error) => {
            console.error("Error fetching backend info:", error);
        });
    }, [getBackendInfo]);

    return null;
};
