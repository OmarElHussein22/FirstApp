import type { Task } from "../Task";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[]; // Expects an array of Task objects
  onToggle: (id: number) => void; // Passes this function down to TaskItem
  onDelete: (id: number) => void; // Passes this function down to TaskItem
}

const TaskList = ({ tasks, onToggle, onDelete }: TaskListProps) => {
  return (
    <ul style={{ padding: 0 }}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TaskList;
