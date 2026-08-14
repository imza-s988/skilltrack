import { createSlice } from "@reduxjs/toolkit";
const User = [
    {
        email: "student@uog.edu",
        password: "123666",
        name: "Ali"
    },
    {
        email: "admin@uog.edu",
        password: "12777",
        name: "IMZA"
    }
];
const saved = JSON.parse(localStorage.getItem("user")) || null;
console.log("saved.data", saved);
const initialState = {
    user: saved || {
        email: "",
        password: "",
        name: "",
    },
    error: null,
};
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            const { email, password } = action.payload;
            if (email === "" || password === "") {
                state.error = "Email and password are required";
                return;
            }
            const found = User.find(
                u => u.email === email && u.password === password
            );
            if (!found) { state.error = "Invalid email or password"; return; }
            state.user = found;
            state.error = null;
            localStorage.setItem("user", JSON.stringify(found));

        },

        logout: (state) => {
            state.user = null;
            state.error = null;
            localStorage.removeItem("user");
        },
    }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;