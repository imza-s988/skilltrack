import React from "react";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchSessions } from "../features/sessions/sessionSlice";
import SessionCard from "../components/SessionCard"
import AddSessionForm from "../components/AddSessionForm";
export default function Session() {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.sessions);
    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchSessions());
        }
    }, [status, dispatch]);
    return (
        <div className="sessionPage">
            <h1>Session Page</h1>
            <AddSessionForm/>
            {status === "loading" && <p>Loading Session.......</p>}
            {status === "failed" && <p>Error:{error}</p>}
            {status === "succeeded" && (
                <div>

                    {
                        Array.isArray(items) && items.map((session) => (
                            <SessionCard key={session._id || session.id} session={session} />
                        ))
                    }
                </div>
            )}
        </div>
    )

}