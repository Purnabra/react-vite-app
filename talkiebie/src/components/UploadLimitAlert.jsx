import React from "react";
export default function UploadLimitAlert({ show, message, color, tag, onClose }) {
    if (!show) return null;

    return (
        <div
            className="np-alert-overlay"
            onClick={onClose}
        >
            <div
                className="np-alert-box"
                onClick={e => e.stopPropagation()}
            >
                {/*!*/}
                <div className="np-alert-icon">
                    {<img src={(color === '#ee1717') ? '/img/failed.gif' : '/img/success.gif'} style={{ width: "85px" }} />}
                </div>

                <h3>{(tag === 'specific') ? <span style={{ color: color }}>Upload Limit Exceeded</span> : (tag === 'common' && color === '#ee1717') ? <span style={{ color: color }}>Operation Failed!!</span> : <span style={{ color: color }}>Operation successfull!!</span>}</h3>

                <p>
                    {message}

                </p>

                <button onClick={onClose}>
                    OK, Got it
                </button>

            </div>
        </div>
    );
}
