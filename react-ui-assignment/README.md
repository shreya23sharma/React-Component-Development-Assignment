# React Component Development Assignment

A React component library built with TypeScript, TailwindCSS, and Storybook. This project demonstrates modern React development practices with two UI components that fulfill the assignment requirements.

## 🚀 Features

### InputField Component
- **Core Features**: Text input with label, placeholder, helper text, error message
- **States**: disabled, invalid, loading
- **Variants**: filled, outlined, ghost
- **Sizes**: small, medium, large
- **Optional Features**: clear button, password toggle, light & dark theme

### DataTable Component
- **Core Features**: Display tabular data, column sorting, row selection, loading state, empty state
- **Selection**: Multiple row selection with select all functionality
- **Sorting**: Click-to-sort on any column
- **States**: Loading spinner and empty state messages

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Storybook** - Component documentation and testing

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-ui-assignment
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Getting Started

### Development Server
```bash
npm run dev
```
Opens the main application at `http://localhost:5173`

### Storybook
```bash
npm run storybook
```
Opens Storybook at `http://localhost:6006` for component documentation and testing


### Build
```bash
# Build the application
npm run build

# Build Storybook
npm run build-storybook
```

## 🚀 Deployment

### Quick Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to production
vercel --prod
```

### Other Deployment Options
- **Netlify**: `npx netlify-cli deploy --prod --dir=dist`
- **GitHub Pages**: `npm run build && npx gh-pages -d dist`
- **Firebase**: `firebase deploy`

📖 **Detailed deployment guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📚 Component Documentation

### InputField

A flexible input component with validation states and optional features.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Controlled input value |
| `onChange` | `(e: React.ChangeEvent<HTMLInputElement>) => void` | - | Change handler |
| `label` | `string` | - | Input label |
| `placeholder` | `string` | - | Placeholder text |
| `helperText` | `string` | - | Helper text below input |
| `errorMessage` | `string` | - | Error message |
| `disabled` | `boolean` | `false` | Disable input |
| `invalid` | `boolean` | `false` | Show error state |
| `loading` | `boolean` | `false` | Show loading spinner |
| `variant` | `'filled' \| 'outlined' \| 'ghost'` | `'outlined'` | Visual variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input size |
| `showClearButton` | `boolean` | `false` | Show clear button |
| `showPasswordToggle` | `boolean` | `false` | Show password toggle |
| `theme` | `'light' \| 'dark'` | `'light'` | Theme variant |

#### Usage Examples

```tsx
// Basic usage
<InputField
  label="Name"
  placeholder="Enter your name"
  helperText="This is a helper text"
/>

// With validation
<InputField
  label="Email"
  invalid={true}
  errorMessage="Invalid email format"
/>

// With optional features
<InputField
  label="Password"
  showPasswordToggle={true}
  showClearButton={true}
/>
```

### DataTable

A data table component with sorting, selection, and state management.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `T[]` | - | Array of data objects |
| `columns` | `Column<T>[]` | - | Column configuration |
| `loading` | `boolean` | `false` | Show loading state |
| `selectable` | `boolean` | `false` | Enable row selection |
| `onRowSelect` | `(selectedRows: T[]) => void` | - | Selection handler |

#### Column Configuration

```tsx
interface Column<T> {
  key: string;           // Unique column identifier
  title: string;         // Column header text
  dataIndex: keyof T;    // Property to display from data
  sortable?: boolean;    // Enable sorting
}
```

#### Usage Examples

```tsx
// Basic table
<DataTable
  data={users}
  columns={columns}
/>

// With selection
<DataTable
  data={users}
  columns={columns}
  selectable={true}
  onRowSelect={(selected) => console.log(selected)}
/>

// Loading state
<DataTable
  data={[]}
  columns={columns}
  loading={true}
/>
```

## 🎨 Styling

The components use TailwindCSS for styling with a consistent design system:

- **Colors**: Gray scale with blue accents
- **Spacing**: Consistent padding and margins
- **Typography**: Clear hierarchy with proper font weights
- **States**: Hover, focus, and disabled states
- **Themes**: Light and dark mode support

## ♿ Accessibility

Both components are built with accessibility in mind:

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Proper HTML structure
- **Color Contrast**: WCAG compliant color combinations


## 📁 Project Structure

```
src/
├── components/
│   ├── InputField/
│   │   ├── InputField.tsx
│   │   └── InputField.stories.tsx
│   └── DataTable/
│       ├── DataTable.tsx
│       └── DataTable.stories.tsx
├── App.tsx
└── main.tsx
```

## 🚀 Deployment

### Storybook Deployment
The Storybook can be deployed to various platforms:

1. **Chromatic** (Recommended for Storybook)
2. **Vercel**
3. **Netlify**
4. **GitHub Pages**

### Build Output
```bash
npm run build-storybook
```
This creates a `storybook-static` folder ready for deployment.

## 📄 Assignment Requirements Fulfilled

This project fulfills all the requirements of the React Component Development Assignment:

✅ **Two Working Components** - InputField and DataTable with all required features  
✅ **TypeScript Implementation** - Complete type safety and interfaces  
✅ **Responsive Design** - Mobile-first approach with TailwindCSS  
✅ **Accessibility** - ARIA labels, keyboard navigation, screen reader support  
✅ **Modern Styling** - Clean, professional design with multiple variants  
✅ **Storybook Documentation** - Interactive component playground  
✅ **Clear Project Structure** - Organized, scalable codebase  

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Update documentation
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.