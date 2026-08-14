import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addSession } from "../features/sessions/sessionSlice";

export default function AddSessionForm() {
    const dispatch = useDispatch();
    const [title, setTitle] = useState("");
    const [topic, setTopic] = useState("React");
    const [hours, setHours] = useState(1);
    const [completed, setCompleted] = useState("false");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        dispatch(addSession({ title, topic, hours: Number(hours), completed }));
        setTitle("");
        setTopic("React");
        setHours(1);
    };

    return (
        <form onSubmit={handleSubmit} className="add-session-form">
            <input
                type="text"
                placeholder="Session title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="React">React</option>
                <option value="Node">Node</option>
                <option value="Database">Database</option>
            </select>
            <select value={completed} onChange={(e) => setCompleted(e.target.value === "true")}>
                <option value="true">Completed</option>
                <option value="false">Pending</option>

            </select>


            <input
                type="number"
                min="1"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
            />

            <button type="submit" disabled={!title.trim()}>
                Add
            </button>
        </form>
    );
}