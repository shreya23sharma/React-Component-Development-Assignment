import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A flexible input component with validation states, multiple variants, and optional features.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["filled", "outlined", "ghost"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is a helper text",
  },
};

export const ErrorState: Story = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    invalid: true,
    errorMessage: "Invalid email format",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Field",
    placeholder: "Can't type here",
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    label: "Loading Field",
    placeholder: "Loading...",
    loading: true,
  },
};

export const WithClearButton: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search...",
    showClearButton: true,
  },
};

export const PasswordField: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    showPasswordToggle: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Filled Variant</h3>
        <InputField
          label="Filled Input"
          placeholder="Filled variant"
          variant="filled"
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Outlined Variant</h3>
        <InputField
          label="Outlined Input"
          placeholder="Outlined variant"
          variant="outlined"
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Ghost Variant</h3>
        <InputField
          label="Ghost Input"
          placeholder="Ghost variant"
          variant="ghost"
        />
      </div>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField
        label="Small Size"
        placeholder="Small input"
        size="sm"
      />
      <InputField
        label="Medium Size"
        placeholder="Medium input"
        size="md"
      />
      <InputField
        label="Large Size"
        placeholder="Large input"
        size="lg"
      />
    </div>
  ),
};

export const DarkTheme: Story = {
  args: {
    label: "Dark Theme Input",
    placeholder: "Dark theme example",
    theme: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};
