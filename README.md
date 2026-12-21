# 🚀 React Component Library

A modern and reusable React Component Library built using **React JS, JavaScript, CSS3, and Vite**.

This project contains three reusable UI components: **Button, Card, and Modal**. Each component is designed with reusable properties, responsive styling, and interactive functionality.

---

## 🌟 Project Overview

The React Component Library helps developers build user interfaces faster by using reusable and customizable components.

### ✨ Key Features

- Reusable Button, Card, and Modal components.
- Multiple button variants and sizes.
- Customizable card layouts.
- Interactive modal popup.
- Keyboard accessibility.
- Escape key support for closing the modal.
- Click outside to close the modal.
- Responsive user interface.
- Clean and reusable React code.
- Component showcase with live examples.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React JS | Building reusable UI components |
| JavaScript | Application functionality |
| HTML5 | Page structure |
| CSS3 | Styling and animations |
| Vite | Development server and build tool |
| Git & GitHub | Version control and project hosting |

---

## 📂 Project Structure

```text
component-library/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── Card.jsx
│   │   ├── Card.css
│   │   ├── Modal.jsx
│   │   └── Modal.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/varunvarun4380-coder/component-library.git
```

### 2. Navigate to the Project Folder

```bash
cd component-library
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the local development URL shown in your terminal, usually:

```text
http://localhost:5173
```

---

# 🧩 Components Documentation

## 1. Button Component

The Button component is a reusable UI element that supports different styles, sizes, and click events.

### Import

```jsx
import Button from "./components/Button";
```

### Usage Example

```jsx
<Button variant="primary" size="medium">
  Primary Button
</Button>

<Button variant="secondary" size="medium">
  Secondary Button
</Button>

<Button variant="danger" size="medium">
  Delete
</Button>

<Button variant="outline" size="large">
  Outline Button
</Button>
```

### Button Props

| Property | Description | Default |
|---|---|---|
| children | Button text or content | Required |
| variant | Button style | primary |
| size | Button size | medium |
| onClick | Click event handler | undefined |
| disabled | Disable button | false |
| type | HTML button type | button |

### Available Variants

- `primary`
- `secondary`
- `danger`
- `outline`

### Available Sizes

- `small`
- `medium`
- `large`

---

## 2. Card Component

The Card component is used to display information in a clean and organized layout.

It supports titles, descriptions, images, custom content, and footer sections.

### Import

```jsx
import Card from "./components/Card";
```

### Usage Example

```jsx
<Card
  title="React Development"
  description="Build modern applications using React."
  footer="Learn More"
/>
```

### Card with Custom Content

```jsx
<Card title="My Project">
  <p>
    This is a reusable React Card component.
  </p>

  <button>Explore Project</button>
</Card>
```

### Card Props

| Property | Description |
|---|---|
| title | Card heading |
| description | Card description |
| image | Optional image URL |
| children | Custom card content |
| footer | Footer content |

### Card Features

- Customizable content.
- Optional image display.
- Flexible footer section.
- Reusable card layout.
- Responsive styling.

---

## 3. Modal Component

The Modal component displays popup content on the screen.

It uses React state to control visibility and provides multiple ways to close the popup.

### Import

```jsx
import { useState } from "react";
import Modal from "./components/Modal";
import Button from "./components/Button";
```

### Usage Example

```jsx
function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Welcome"
      >
        <p>
          Welcome to my React Component Library!
        </p>
      </Modal>
    </div>
  );
}

export default App;
```

### Modal Props

| Property | Description |
|---|---|
| isOpen | Controls modal visibility |
| onClose | Function to close the modal |
| title | Modal heading |
| children | Modal body content |

### Modal Features

- Open and close functionality.
- Close button.
- Close when clicking outside the modal.
- Escape key support.
- Accessible dialog attributes.
- Reusable popup interface.

---

## 📱 Responsive Design

The application is designed to provide a smooth user experience across different screen sizes.

- Desktop screens.
- Tablet screens.
- Mobile devices.

---

## 🎨 UI Design Features

- Modern component showcase.
- Consistent spacing and styling.
- Smooth hover animations.
- Clean layouts.
- Reusable CSS styles.
- User-friendly interactions.

---

## 📚 What I Learned

By completing this project, I gained practical experience in:

1. Creating reusable React components.
2. Understanding React props.
3. Managing component state using `useState`.
4. Handling user interactions and events.
5. Using `useEffect` for keyboard event handling.
6. Creating responsive layouts using CSS.
7. Implementing reusable UI designs.
8. Maintaining project documentation using Markdown.
9. Managing source code using Git and GitHub.

---

## 🚀 Future Improvements

- Add more reusable components.
- Introduce a Dropdown component.
- Add an Input component.
- Improve component customization.
- Add theme support.
- Add component testing.

---

## 👨‍💻 Author

**Varun**

Computer Science Engineering

GitHub Profile:

https://github.com/varunvarun4380-coder

---

## 🔗 Project Repository

[React Component Library – GitHub](https://github.com/varunvarun4380-coder/component-library)

---

## 📄 License

This project is created for educational and learning purposes.