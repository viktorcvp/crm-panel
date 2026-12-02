import { useState } from 'react';
import { Plus, Search, ArrowUpRight, Edit2, Trash2, X } from 'lucide-react';

interface Customer {
  id: number;
  name: string;
  status: 'Approved' | 'Blocked' | 'Rejected';
  email: string;
  dob: string;
}

const initialCustomers: Customer[] = [
  { id: 1, name: 'Alyvia Kelley', status: 'Approved', email: 'a.kelley@gmail.com', dob: '1978-06-18' },
  { id: 2, name: 'Jaiden Nixon', status: 'Approved', email: 'jaiden.n@gmail.com', dob: '1963-09-30' },
  { id: 3, name: 'Ace Foley', status: 'Blocked', email: 'ace.fo@yahoo.com', dob: '1985-12-09' },
  { id: 4, name: 'Nikolai Schmidt', status: 'Rejected', email: 'nikolai.schmidt1964@outlook.com', dob: '1956-03-22' },
  { id: 5, name: 'Clayton Charles', status: 'Approved', email: 'me@clayton.com', dob: '1971-10-14' },
];

export default function Users() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchTerm, setSearchTerm] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');

  const filteredCustomers = customers
    .filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => a.id - b.id);

  const handleOpenCreate = () => {
    setEditingCustomer(null);
    setName(''); setEmail(''); setDob('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setName(customer.name);
    setEmail(customer.email);
    setDob(customer.dob);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    if (editingCustomer) {
      setCustomers(customers.map(c =>
        c.id === editingCustomer.id ? { ...c, name, email, dob } : c
      ));
    } else {
      const newCustomer: Customer = {
        id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
        name, email, dob: dob || '2000-01-01', status: 'Approved',
      };
      setCustomers([...customers, newCustomer]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этого клиента?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-500';
      case 'Blocked': return 'bg-gray-500';
      case 'Rejected': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="p-8 relative">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Список клиентов</h1>
        <div className="text-sm text-gray-500">
          Dashboard / <span className="text-gray-900">Список клиентов</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} /> НОВЫЙ КЛИЕНТ
        </button>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Поиск по имени или email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 w-72 text-gray-900 bg-white"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-medium text-gray-500">#</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-500">Полное имя</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-500">Статус</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-500">Электронная почта</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-500">Дата рождения</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-500 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  Клиенты не найдены.
                </td>
              </tr>
            )}

            {filteredCustomers.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 group transition-colors">
                <td className="px-6 py-4 text-sm text-gray-500">{user.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor(user.status)}`}></span>
                    <span className="text-gray-700">
                      {user.status === 'Approved' ? 'Одобрено' : user.status === 'Blocked' ? 'Заблокирован' : 'Отклонено'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{user.dob}</td>
                <td className="px-6 py-4 text-sm text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setViewingCustomer(user)}
                      className="p-2 border border-gray-200 rounded-md hover:bg-gray-100 text-gray-500 hover:text-blue-600 bg-white"
                      title="Просмотр"
                    >
                      <ArrowUpRight size={16} />
                    </button>
                    <button
                      onClick={() => handleOpenEdit(user)}
                      className="p-2 border border-gray-200 rounded-md hover:bg-gray-100 text-gray-500 hover:text-blue-600 bg-white"
                      title="Редактировать"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-2 border border-gray-200 rounded-md hover:bg-red-50 text-gray-500 hover:text-red-600 bg-white"
                      title="Удалить"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* МОДАЛЬНОЕ ОКНО: РЕДАКТИРОВАНИЕ / СОЗДАНИЕ */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900">
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-900">
              {editingCustomer ? 'Редактировать клиента' : 'Добавить клиента'}
            </h2>

            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Полное имя</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-900 bg-white" placeholder="Иван Иванов" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-900 bg-white" placeholder="ivan@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Дата рождения</label>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-900 bg-white" />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Отмена</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Сохранить</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО: ПРОСМОТР ПРОФИЛЯ */}
      {viewingCustomer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative">
            <button onClick={() => setViewingCustomer(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900">
              <X size={20} />
            </button>

            <div className="flex flex-col items-center mb-6 mt-4">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                {viewingCustomer.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{viewingCustomer.name}</h2>
              <p className="text-gray-500">{viewingCustomer.email}</p>
            </div>

            <div className="space-y-3 bg-gray-50 rounded-lg p-4 text-sm text-gray-900">
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">ID:</span>
                <span className="font-medium text-gray-900">{viewingCustomer.id}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Статус:</span>
                <span className="font-medium flex items-center gap-2 text-gray-900">
                  <span className={`w-2 h-2 rounded-full ${getStatusColor(viewingCustomer.status)}`}></span>
                  {viewingCustomer.status === 'Approved' ? 'Одобрено' : viewingCustomer.status === 'Blocked' ? 'Заблокирован' : 'Отклонено'}
                </span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-500">Дата рождения:</span>
                <span className="font-medium text-gray-900">{viewingCustomer.dob}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={() => setViewingCustomer(null)} className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800">Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}