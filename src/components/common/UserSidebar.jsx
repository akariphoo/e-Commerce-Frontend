import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { UserAuthContext } from '../context/UserAuth';

const UserSidebar = () => {
    const { logout } = useContext(UserAuthContext);
    return (
        <div className="card shadow mb-5 sidebar">
            <div className="card-body p-4">
                <ul>
                    <li>
                        <Link to="/account">Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/account/orders">Orders</Link>
                    </li>
                    <li>
                        <Link to="#">Change Password</Link>
                    </li>
                    <li>
                        <a href="#" onClick={(e) => {
                            e.preventDefault();
                            logout();
                        }}>Logout</a>

                    </li>

                </ul>
            </div>
        </div>
    )
}

export default UserSidebar