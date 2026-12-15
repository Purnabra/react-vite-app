import React from "react";
import "../assets/css/EmptyList.css";
import { FaUsers, FaUserPlus } from "react-icons/fa";

const EmptyList = ({ type = "followers" }) => {

    const isFollowers = type === "followers";

    return (
        <div className="empty-follow-container">

            <div className="empty-follow-icon">
			
			{(isFollowers) ? <FaUsers/> :  <FaUserPlus/>}
               
            </div>

            <h3>
                {isFollowers
                    ? "No followers yet"
                    : "Not following anyone"}
            </h3>

            <p>
                {isFollowers
                    ? "When someone follows you, they'll appear here."
                    : "People you follow will appear here. Discover interesting profiles and connect with them."
                }
            </p>

        </div>
    );
};

export default EmptyList;
