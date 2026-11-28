
function UserItem({ user, onDelete }) {
  return (
    <li className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div>
        <h3 className="font-bold text-slate-800">{user.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{user.email}</p>
      </div>

      <button
        onClick={() => onDelete(user.id)}
        className="rounded-lg bg-red-500 px-3 py-2 text-white hover:bg-red-600"
      >
        حذف
      </button>
    </li>
  );
}

export default UserItem;
