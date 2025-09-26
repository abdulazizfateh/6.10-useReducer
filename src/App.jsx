import { useReducer, useState } from "react";

const initialState = [];

function reducer(state, action) {
    switch (action.type) {
        case "ADD":
            return [...state, { id: Date.now(), ...action.payload }];
        case "DELETE":
            return state.filter((user) => user.id !== action.payload);
        case "UPDATE":
            return state.map((user) =>
                user.id === action.payload.id ? action.payload : user
            );
        default:
            return state;
    }
}

const App = () => {
    const [users, dispatch] = useReducer(reducer, initialState);

    const [form, setForm] = useState({ username: "", age: "" });
    const [editingId, setEditingId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.username || !form.age) return;

        if (editingId) {
            dispatch({
                type: "UPDATE",
                payload: { id: editingId, ...form },
            });
            setEditingId(null);
        } else {
            dispatch({ type: "ADD", payload: form });
        }

        setForm({ username: "", age: "" });
    };

    const handleEdit = (user) => {
        setForm({ username: user.username, age: user.age });
        setEditingId(user.id);
    };

    return (
        <div className="min-h-screen flex flex-col items-center p-6">
            <form
                onSubmit={handleSubmit}
                className="w-[400px] flex flex-col gap-2"
            >
                <input
                    type="text"
                    placeholder="Username"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    className="w-full border border-gray-300 rounded p-2 outline-none focus:border-gray-700"
                />
                <input
                    type="number"
                    placeholder="Age"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full border border-gray-300 rounded p-2 outline-none focus:border-gray-700"
                />
                <button
                    type="submit"
                    className="w-full bg-[#c9ff6e] py-2 rounded transition"
                >
                    {editingId ? "Update User" : "Add User"}
                </button>
            </form>

            <div className="mt-8 w-[400px]">
                {users.length === 0 && (
                    <p className="text-gray-500">No users added yet.</p>
                )}
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="flex justify-between items-center border border-gray-300 p-2"
                    >
                        <div>
                            <p>{user.username}</p>
                            <p className="text-gray-600 text-sm">{user.age}</p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleEdit(user)}>
                                Edit
                            </button>
                            <button
                                onClick={() => dispatch({ type: "DELETE", payload: user.id })} className="text-red-500">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;