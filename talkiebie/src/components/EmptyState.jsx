import React from "react";
import "../assets/css/EmptyState.css";

const EmptyState = () => {
  return (
 <div className="empty-state">
      <div className="empty-icon">
        👤
      </div>

      <h3>No Users Found</h3>

      <p>
        We couldn't find any users here.
      </p>

      {/*<span>
        Try searching with a different name.
</span>*/}
    </div>
  );
};

export default EmptyState;
