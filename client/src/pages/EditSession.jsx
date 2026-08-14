import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateSession } from "../features/sessions/sessionSlice";

export default function EditSession() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { items } = useSelector((state) => state.sessions);
    const sessionToEdit = items.find((item) => item._id === id);

    const [title, setTitle] = useState("");
    const [topic, setTopic] = useState("React");
    const [hours, setHours] = useState(1);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        if (sessionToEdit) {
            setTitle(sessionToEdit.title || "");
            setTopic(sessionToEdit.topic || "React");
            setHours(sessionToEdit.hours || 1);
            setCompleted(sessionToEdit.completed || false);
        }
    }, [sessionToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        dispatch(
            updateSession({
                id,
                updatedData: { title, topic, hours: Number(hours), completed },
            })
        );
        navigate("/sessions");
    };

    if (!sessionToEdit) return <p>Session not found!</p>;

    return (
        <div className="edit-container">

            <h2>Edit Session</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-grp">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div>
                    <label>Topic</label>
                    <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                        <option value="React">React</option>
                        <option value="Node">Node</option>
                        <option value="Database">Database</option>
                    </select>
                </div>

                <div >
                    <label>Hours</label>
                    <input
                        type="number"
                        min="1"
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                    />
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={completed}
                            onChange={(e) => setCompleted(e.target.checked)}
                        />
                        Completed
                    </label>
                </div>

                <div>
                    <button type="submit" disabled={!title.trim()}>
                        Save
                    </button>
                    <button type="button" onClick={() => navigate("/sessions")}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}