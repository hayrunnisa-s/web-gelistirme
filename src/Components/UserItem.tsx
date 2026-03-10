import type { IUser } from '../Interfaces/IUser';

interface Props {
  user: IUser;
  onDelete: (id: string | number) => void;
}

export default function UserItem({ user, onDelete }: Props) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center mb-4 transition hover:shadow-md">
      <div>
        <h3 className="text-blue-600 font-semibold text-lg">{user.name}</h3>
        <div className="text-gray-500 text-sm mt-2 space-y-1">
          <p className="flex items-center gap-2">📧 {user.email}</p>
          <p className="flex items-center gap-2">📱 {user.phone || '-'}</p>
          <p className="flex items-center gap-2">🏢 {user.company || '-'}</p>
        </div>
      </div>
      <button
        onClick={() => onDelete(user.id)}
        className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition flex items-center gap-2 font-medium"
      >
        🗑️ Sil
      </button>
    </div>
  );
}