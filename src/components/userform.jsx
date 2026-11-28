
import { useState } from "react";

function UserForm({ onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) return;

    onAddUser({ name, email });

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="نام کاربر"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
      />

      <input
        type="email"
        placeholder="ایمیل کاربر"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700"
      >
        افزودن کاربر
      </button>
    </form>
  );
}

export default UserForm;
