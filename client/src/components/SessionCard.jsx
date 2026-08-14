import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteSession } from "../features/sessions/sessionSlice";

export default function SessionCard({ session }) {
    const dispatch = useDispatch();

    return (
        <div className="session-card">
            <div className="card-info">
                <h3>{session.title}</h3>
                <div className="card-badges">
                    <span className="badge topic-badge">{session.topic}</span>
                    <span className="badge-text">{session.hours} hours</span>
                    <span className="badge-text">
                        {session.completed ? "Completed" : "Pending"}
                    </span>
                </div>
            </div>

            <div className="card-actions">
                <Link to={`/sessions/edit/${session._id}`} className="edit-btn">
                    Edit
                </Link>
                <button
                    onClick={() => dispatch(deleteSession(session._id))}
                    className="delete-btn"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}