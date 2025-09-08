import { DataTable } from './components/DataTable/DataTable';
import type { Column } from './components/DataTable/DataTable';
import { InputField } from './components/InputField/InputField';
import { useState } from 'react';

// Sample data for the DataTable
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const sampleData: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Manager' },
];

const columns: Column<User>[] = [
  { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`min-h-screen p-8 transition-colors ${
      theme === 'light' ? 'bg-gray-100' : 'bg-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <div className="flex justify-center items-center gap-4 mb-4">
          <h1
  className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold ${
    theme === "light" ? "text-blue-600" : "text-blue-400"
  }`}
>
  React UI Components Assignment
</h1>

            <button
              onClick={toggleTheme}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                theme === 'light'
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>
          <p className={`text-lg ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            InputField and DataTable components built with React, TypeScript, and TailwindCSS
          </p>
        </div>
        
        {/* InputField Demo */}
        <div className={`p-6 rounded-lg shadow-md transition-colors ${
          theme === 'light' ? 'bg-white' : 'bg-gray-800'
        }`}>
          <h2 className={`text-2xl font-semibold mb-4 ${
            theme === 'light' ? 'text-gray-800' : 'text-white'
          }`}>
            InputField Component
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Name"
              placeholder="Enter your name"
              helperText="This is a helper text"
              theme={theme}
            />
            <InputField
              label="Email"
              placeholder="Enter your email"
              variant="filled"
              size="lg"
              theme={theme}
            />
            <InputField
              label="Error Example"
              placeholder="This field has an error"
              invalid={true}
              errorMessage="This field is required"
              theme={theme}
            />
            <InputField
              label="Disabled Field"
              placeholder="This field is disabled"
              disabled={true}
              theme={theme}
            />
            <InputField
              label="Loading State"
              placeholder="Loading..."
              loading={true}
              theme={theme}
            />
            <InputField
              label="With Clear Button"
              placeholder="Type to search..."
              showClearButton={true}
              theme={theme}
            />
            <InputField
              label="Password Field"
              placeholder="Enter your password"
              showPasswordToggle={true}
              theme={theme}
            />
            <InputField
              label="Small Size"
              placeholder="Small input"
              size="sm"
              theme={theme}
            />
          </div>
        </div>

        {/* DataTable Demo */}
        <div className={`p-6 rounded-lg shadow-md transition-colors ${
          theme === 'light' ? 'bg-white' : 'bg-gray-800'
        }`}>
          <h2 className={`text-2xl font-semibold mb-4 ${
            theme === 'light' ? 'text-gray-800' : 'text-white'
          }`}>
            DataTable Component
          </h2>
          
          <div className="mb-6">
            <h3 className={`text-lg font-medium mb-3 ${
              theme === 'light' ? 'text-gray-700' : 'text-gray-300'
            }`}>
              With Selection
            </h3>
            <DataTable
              data={sampleData}
              columns={columns}
              selectable={true}
              onRowSelect={(selectedRows) => {
                console.log('Selected rows:', selectedRows);
              }}
            />
          </div>

          <div className="mb-6">
            <h3 className={`text-lg font-medium mb-3 ${
              theme === 'light' ? 'text-gray-700' : 'text-gray-300'
            }`}>
              Loading State
            </h3>
            <DataTable
              data={[]}
              columns={columns}
              loading={true}
            />
          </div>

          <div>
            <h3 className={`text-lg font-medium mb-3 ${
              theme === 'light' ? 'text-gray-700' : 'text-gray-300'
            }`}>
              Empty State
            </h3>
            <DataTable
              data={[]}
              columns={columns}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
