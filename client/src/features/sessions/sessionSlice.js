import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../../api/axios.js";

export const fetchSessions = createAsyncThunk("sessions/fetchSessions", async () => {
    try {
        const response = await axios.get("http://localhost:3000/api/sessions");
        return response.data;
    } catch (error) {
        throw error.response?.data?.message || "Failed to fetch sessions ";
    }
});

export const addSession = createAsyncThunk(
    "sessions/addSession",
    async (newSessionData, { rejectWithValue }) => {
        try {
            const response = await axios.post("/sessions", newSessionData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to add session"
            );
        }
    }
);

export const updateSession = createAsyncThunk(
    "sessions/updateSession",
    async ({ id, updatedData }, { rejectWithValue }) => {
        try {
            const response = await axios.put(`/sessions/${id}`, updatedData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to update session"
            );
        }
    }
);


export const deleteSession = createAsyncThunk(
    "sessions/deleteSession",
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`/sessions/${id}`);
            return id; 
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to delete session"
            );
        }
    }
);
const sessionSlice = createSlice({
    name: "sessions",
    initialState: {
        items: [],
        status: "idle",
        error: null
    },
    extraReducers: (builder) => {
        builder.addCase(fetchSessions.pending, (state) => {
            state.status = "loading";
            state.error = null;

        });
        builder.addCase(fetchSessions.fulfilled, (state, action) => {

            console.log("action", action.payload);
            state.status = "succeeded";
            state.items = action.payload;

        });
        builder.addCase(fetchSessions.rejected, (state) => {
            state.status = "failed";
            state.error = action.error.message || "Failed to fetch sessions";

        });
        builder.addCase(addSession.fulfilled, (state, action) => {
            state.items.push(action.payload);
        });
        builder.addCase(updateSession.fulfilled, (state, action) => {
            const index = state.items.findIndex((item) => item._id === action.payload._id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        })
            .addCase(deleteSession.fulfilled, (state, action) => {
                state.items = state.items.filter((item) => item._id !== action.payload);
            });


    },
});

export default sessionSlice.reducer;