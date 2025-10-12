# Tabs & Badge Component - Design System

This project is a **technical test assignment** focused on building an accessible, scalable, and well-structured **Tabs & Badge components** for a Design System using **React**, **TypeScript**, **CSS (BEM)**, and **Testing Library**.

The goal is to demonstrate **clean architecture**, **component composition**, **accessibility best practices**, and **keyboard navigation support**, all while maintaining a developer-friendly environment.

## Live link

https://prima-design-system-test.netlify.app/

[![Netlify Status](https://api.netlify.com/api/v1/badges/99d06d78-0610-41a7-8c1d-d3d254c1dabe/deploy-status)](https://app.netlify.com/projects/prima-design-system-test/deploys)

## Features

- `<Tabs/>` Composable architecture with:
  - `Tabs` (root)
  - `TabsList` (container for triggers)
  - `Tab` (trigger button)
  - `TabsPanel` (content section)
- **Accessible** implementation with proper WAI-ARIA roles, `aria-labelledby`, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- Supports **RTL** and **LTR** directions automatically.
- Responsive layout with horizontal scroll for overflow content.
- Support for optional `Badge` elements inside tabs.
- Tokens-based styling system.
- Unit tests with **React Testing Library**.
- ESLint + Prettier setup for code quality and formatting.

## 🚀 Getting Started

### 1. Clone the repository

```sh
git clone https://github.com/your-username/tabs-component.git
cd tabs-component
```

### 2. Install dependencies

```sh
npm install
```

### 3. Compile and Hot-Reload for Development

```sh
npm run dev
```

Then, visit [localhost:5173](http://localhost:5173/).

### 4. Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

### Figma file

The figma file of the home test is available [here](https://www.figma.com/design/OclakAGLSXDoMKLFvwLNMP/%F0%9F%92%BB-Design-System-Home-Test---Tabs-Component?node-id=0-1&t=4pG7NN6HKxgxroDz-1).

## Project Structure

```
public/
    └── Fonts/
        └── Inter.woff2
src/
├── components/
│   ├── Tabs/
│   │   ├── Tabs.tsx
│   │   ├── TabsList.tsx
│   │   ├── Tab.tsx
│   │   ├── TabsPanel.tsx
│   │   ├── Tabs.css
│   │   └── types.ts
│   └── Badge/
│       └── Badge.css
│       └── Badge.tsx
│       └── types.tsx
├── contexts/
│   └── TabsContext.tsx
├── hooks/
│   └── useTabsKeyboardNavigation.ts
├── utils/
│   └── Tabs.ts
├── styles/
│   └── global.css
│   └── tokens.css
├── tests/
│   └── Tabs.test.tsx
└── App.tsx
```

## Development Notes

### Accessibility

- `aria-labelledby` links the tablist to a visible or hidden label.
- Each `Tab` has:
  - `role="tab"`
  - `aria-selected`
  - `aria-controls`
- Each TabsPanel has:
  - `role="tabpanel"`
  - `tabIndex={0}` for keyboard focus
- Keyboard navigation:
  - ArrowLeft / ArrowRight → move focus between tabs
  - `Home` / `End` → jump to first / last tab
  - RTL detection via `document.documentElement.dir`.
- Developed following the [ARIA Authoring Practice Guide](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/),

### Styling

- Based on CSS variables defined in `tokens.css`
- Follows BEM naming convention:
  - `.tabs`
  - `.tabs__list`
  - `.tabs__tab`
  - `.tabs__tab--pill` / `.tabs__tab--underline`

## Testing

Run the test suite with:

```sh
npm run test
```

## Design System Considerations

- Max tab width + text-overflow: ellipsis to prevent layout breaks
- Horizontal scrolling on overflow
- Tokenized spacing and colors for easy theming
- Safe defaults for props (variants)

## Linting & Formatting

- **ESLint**: Enforces best practices and code style.

- **Prettier**: Auto-formats code on save.

### Future Improvements

- Handle errors better and send error messages to the UI.
- Improve text truncation behavior in `Tab` when a `Badge` component is rendered alongside the label.
- Increase testing coverage, like testing keyboard navigation or `TabsContext`
- Use storybook to showcase.
