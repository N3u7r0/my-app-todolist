export interface Task {
  id: number;
  task: string;
  prioridad: number|string; // puede ser un numero xq el inputo maneja numeros q los modifico a string con getPrioridadLabel() en el componente add-Task
}
