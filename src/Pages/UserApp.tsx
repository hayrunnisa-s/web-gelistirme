import { useState } from 'react';
import type { IUser } from '../Interfaces/IUser';
import UserItem from '../Components/UserItem';

// Görseldeki gibi API'den gelmiş gibi davranan örnek veriler
const initialUsers: IUser[] = [
  { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', phone: '1-770-736-8031 x56442', company: 'Romaguera-Crona', source: 'api' },
  { id: 2, name: 'Ervin Howell', email: 'Shanna@melissa.tv', phone: '010-692-6593 x09125', company: 'Deckow-Crist', source: 'api' },
  { id: 3, name: 'Clementine Bauch', email: 'Nathan@yesenia.net', phone: '1-463-123-4447', company: 'Romaguera-Jacobson', source: 'api' },
];

export default function UserApp() {
  const [users, setUsers] = useState<IUser[]>(initialUsers);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '' });

  // İstatistik hesaplamaları
  const apiCount = users.filter(u => u.source === 'api').length;
  const localCount = users.filter(u => u.source === 'local').length;
  const totalCount = users.length;

  // Yeni Kullanıcı Ekleme Formunu Yönetme
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const newUser: IUser = {
      id: Date.now(),
      ...formData,
      source: 'local'
    };
    
    setUsers([newUser, ...users]); // Yeni ekleneni en başa koyar
    setFormData({ name: '', email: '', phone: '', company: '' }); // Formu temizler
  };

  const handleDelete = (id: string | number) => {
    setUsers(users.filter(todo => todo.id !== id));
  };

  const handleReset = () => {
    setUsers(initialUsers);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Üst Mor Başlık Alanı */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-center text-white shadow-lg">
          <h1 className="text-3xl font-bold mb-2 flex justify-center items-center gap-3">
            🚀 React CRUD Uygulaması
          </h1>
          <p className="text-blue-100">Modern arayüz yönetimi ve CRUD işlemleri</p>
        </div>

        {/* İstatistik Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-500 mb-1">{totalCount}</div>
            <div className="text-gray-500 text-sm">Toplam Kullanıcı</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-500 mb-1">{apiCount}</div>
            <div className="text-gray-500 text-sm">API'den Gelen</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl font-bold text-blue-500 mb-1">{localCount}</div>
            <div className="text-gray-500 text-sm">Lokal Eklenen</div>
          </div>
        </div>

        {/* Yenile Butonu */}
        <div className="flex justify-center">
          <button onClick={handleReset} className="bg-teal-500/20 text-teal-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-500/30 transition">
            🔄 API'den Yenile (Listeyi Sıfırla)
          </button>
        </div>

        {/* Form Alanı */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
            ➕ Yeni Kullanıcı Ekle
          </h2>
          <form onSubmit={handleAddUser} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad *</label>
              <input required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Örn: Ahmet Yılmaz" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Örn: ahmet@email.com" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Örn: 0532 123 4567" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Şirket</label>
              <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Örn: ABC Teknoloji" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" />
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition font-medium w-full md:w-auto mt-4 shadow-md">
              Kullanıcı Ekle
            </button>
          </form>
        </div>

        {/* Listeleme Alanı */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            👥 Kullanıcı Listesi
          </h2>
          {users.length === 0 ? (
            <div className="bg-white p-6 rounded-xl text-center text-gray-500 border border-gray-100">Kayıtlı kullanıcı bulunamadı.</div>
          ) : (
            <div className="space-y-3">
              {users.map(user => (
                <UserItem key={user.id} user={user} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}