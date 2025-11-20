import { useContext } from "react"
import { Navigate } from "react-router-dom";
import { UserAuthContext } from "./context/UserAuth";

export const UserRequireAuth = ({children}) => {
    const {user} = useContext(UserAuthContext);
    console.log("User not");
    if(!user) {
        return <Navigate to={`/account/login`} />
    }

    return children;
}