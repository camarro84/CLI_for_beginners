import { TaskDefinition } from './missions';

export function getHintText(task: TaskDefinition, level: number, messages: Record<string, any>) {
  const path = task.translationKey + '.hints';
  const hints = path.split('.').reduce((value: any, key: string) => (value ? value[key] : undefined), messages);
  if (!Array.isArray(hints)) return 'No hint available.';
  return hints[Math.min(level - 1, hints.length - 1)] || hints[hints.length - 1];
}

export function getObjectiveText(task: TaskDefinition, messages: Record<string, any>) {
  return task.translationKey.split('.').reduce((value: any, key: string) => (value ? value[key] : undefined), messages)?.objective || '';
}

export function getTaskTitle(task: TaskDefinition, messages: Record<string, any>) {
  return task.translationKey.split('.').reduce((value: any, key: string) => (value ? value[key] : undefined), messages)?.title || '';
}

export function getTaskDescription(task: TaskDefinition, messages: Record<string, any>) {
  return task.translationKey.split('.').reduce((value: any, key: string) => (value ? value[key] : undefined), messages)?.description || '';
}

export function getTaskGoal(task: TaskDefinition, messages: Record<string, any>) {
  return task.translationKey.split('.').reduce((value: any, key: string) => (value ? value[key] : undefined), messages)?.goal || '';
}

export function getTaskSolution(task: TaskDefinition, messages: Record<string, any>) {
  return task.translationKey.split('.').reduce((value: any, key: string) => (value ? value[key] : undefined), messages)?.solution || '';
}
