
import { useState, useEffect } from "react";
import UserForm from "./components/UserForm";
import UserItem from "./components/UserItem";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-slate-800">
          لیست کاربران
        </h1>

        <UserForm onAddUser={addUser} />

        <ul className="mt-6 space-y-3">
          {users.map((user) => (
            <UserItem
              key={user.id}
              user={user}
              onDelete={deleteUser}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
