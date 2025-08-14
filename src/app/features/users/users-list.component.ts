import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UserModel } from '../../core/models/user.model';
import { UsersService } from '../../core/services/user/user.service';
import { MatChipsModule } from "@angular/material/chips";

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatTooltipModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule
],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent implements OnInit {
  private usersService = inject(UsersService);

  users: UserModel[] = [];
  displayedColumns = ['id', 'username', 'email', 'role', 'status', 'actions'];
  loading = true;

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.usersService.getAll().subscribe({
      next: res => {
        this.users = res.data;
        this.loading = false;
      },
      error: () => {
        this.users = [
          { id: 1, username: 'admin', email: 'admin@devstore.com', role: 'Admin', status: 'Ativo' },
          { id: 2, username: 'joao', email: 'joao@email.com', role: 'Cliente', status: 'Inativo' }
        ];
        this.loading = false;
      }
    });
  }

  deleteUser(id: number) {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      this.usersService.delete(id).subscribe(() => {
        this.loadUsers();
      });
    }
  }
}
