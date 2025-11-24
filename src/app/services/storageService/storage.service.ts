import { Injectable, inject } from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Task } from '../../interfaces/task.interface';

@Injectable({ providedIn: 'root' })
export class StorageService {
   platformId = inject(PLATFORM_ID);

  constructor() {}

  // lee si esta en el navegador, para evitrar q se rompa si se ejecuta en node (o en ssr)
   isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  getTasks(): Task[] {
    if (this.isBrowser()) {
      return JSON.parse(localStorage.getItem('tasks') || '[]');
    }
    return [];
  }

  saveTasks(tasks: Task[]) {
    if (this.isBrowser()) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }
}