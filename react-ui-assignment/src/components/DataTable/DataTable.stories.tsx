import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable<User>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A data table component with sorting, selection, loading, and empty states.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof DataTable<User>>;

const columns = [
  { key: "id", title: "ID", dataIndex: "id" as keyof User, sortable: true },
  { key: "name", title: "Name", dataIndex: "name" as keyof User, sortable: true },
  { key: "email", title: "Email", dataIndex: "email" as keyof User, sortable: true },
  { key: "role", title: "Role", dataIndex: "role" as keyof User, sortable: true },
];

const sampleData: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "User" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Manager" },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns,
  },
};

export const WithSelection: Story = {
  args: {
    data: sampleData,
    columns,
    selectable: true,
    onRowSelect: (selectedRows: User[]) => {
      console.log("Selected rows:", selectedRows);
    },
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
  },
};