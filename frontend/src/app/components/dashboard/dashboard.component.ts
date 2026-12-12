import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/taskflow.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard">
      <header class="topbar">
        <div class="brand">TaskFlow <span>MEAN</span></div>
        <div class="user-actions">
          @if (auth.currentUser$ | async; as user) {
            <span>Bonjour, <strong>{{ user.name }}</strong></span>
          }
          <button (click)="auth.logout()" class="btn-logout">Déconnexion</button>
        </div>
      </header>

      <main class="content">
        <section class="new-task-card">
          <h2>Nouvelle tâche</h2>
          <form (ngSubmit)="addTask()" class="task-form">
            <input type="text" [(ngModel)]="title" name="title" placeholder="Titre de la tâche..." required />
            <input type="text" [(ngModel)]="description" name="description" placeholder="Description (optionnel)" />
            <select [(ngModel)]="priority" name="priority">
              <option value="low">Priorité Basse</option>
              <option value="medium">Priorité Moyenne</option>
              <option value="high">Priorité Haute</option>
            </select>
            <button type="submit" class="btn-primary">Ajouter</button>
          </form>
        </section>

        <section class="filters-bar">
          <input
            type="text"
            placeholder="Rechercher une tâche (RxJS)..."
            (input)="onSearch($event)"
            class="search-input"
          />
          <select (change)="onStatusFilter($event)">
            <option value="all">Tous les statuts</option>
            <option value="todo">À faire</option>
            <option value="in_progress">En cours</option>
            <option value="done">Terminé</option>
          </select>
        </section>

        <section class="tasks-grid">
          @for (task of filteredTasks$ | async; track task._id) {
            <div class="task-card" [class]="'priority-' + task.priority">
              <div class="task-header">
                <span class="badge priority">{{ getPriorityLabel(task.priority) }}</span>
                <button (click)="deleteTask(task._id!)" class="btn-delete" title="Supprimer">X</button>
              </div>
              <h3>{{ task.title }}</h3>
              @if (task.description) {
                <p>{{ task.description }}</p>
              }
              <div class="task-footer">
                <select [ngModel]="task.status" (ngModelChange)="changeStatus(task, $event)">
                  <option value="todo">À faire</option>
                  <option value="in_progress">En cours</option>
                  <option value="done">Terminé</option>
                </select>
              </div>
            </div>
          } @empty {
            <p class="empty-state">Aucune tâche trouvée. Ajoutez-en une ci-dessus !</p>
          }
        </section>
      </main>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  auth = inject(AuthService);
  private taskService = inject(TaskService);

  title = '';
  description = '';
  priority: 'low' | 'medium' | 'high' = 'medium';

  private searchSubject = new BehaviorSubject<string>('');
  private statusFilterSubject = new BehaviorSubject<string>('all');

  filteredTasks$: Observable<Task[]> = combineLatest([
    this.taskService.tasks$,
    this.searchSubject,
    this.statusFilterSubject
  ]).pipe(
    map(([tasks, search, status]) =>
      tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
          task.description.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = status === 'all' || task.status === status;
        return matchesSearch && matchesStatus;
      })
    )
  );

  ngOnInit(): void {
    this.taskService.loadTasks().subscribe();
  }

  addTask(): void {
    if (!this.title.trim()) return;
    this.taskService.createTask({
      title: this.title,
      description: this.description,
      priority: this.priority
    }).subscribe(() => {
      this.title = '';
      this.description = '';
      this.priority = 'medium';
    });
  }

  changeStatus(task: Task, status: 'todo' | 'in_progress' | 'done'): void {
    if (!task._id) return;
    this.taskService.updateTask(task._id, { status }).subscribe();
  }

  deleteTask(id: string): void {
    this.taskService.deleteTask(id).subscribe();
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchSubject.next(value);
  }

  onStatusFilter(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.statusFilterSubject.next(value);
  }

  getPriorityLabel(priority: string): string {
    const labels: Record<string, string> = { low: 'Basse', medium: 'Moyenne', high: 'Haute' };
    return labels[priority] || priority;
  }
}
