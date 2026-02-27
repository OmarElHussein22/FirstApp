import React, { useState } from "react";

// 1. Tell TypeScript what 'props' to expect
interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

const AddTaskForm = ({ onAdd }: AddTaskFormProps) => {
  // 2. This state only manages the text in the input box
  const [text, setText] = useState<string>("");

  // 3. This runs when the "Add Task" button is clicked
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Stops the page from refreshing

    if (text.trim()) {
      onAdd(text); // 4. Send the text up to App.tsx
      setText(""); // 5. Clear the input box for the next task
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)} // Update local state as user types
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTaskForm;
// 2. Local State vs. Main State
// This is the part that confuses most people. Why another useState?
// Local State (text): This tracks what the user is typing right now. It stays inside the form.
// Main State (tasks): This lives in App.tsx.
// The AddTaskForm only "talks" to the main state when the user clicks the button.
