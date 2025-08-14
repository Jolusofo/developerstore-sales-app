import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { UsersService } from '../../../core/services/user/user.service';
import { UpdateUserModel } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatSelectModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private usersService = inject(UsersService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: ['User', Validators.required],
    status: ['Active', Validators.required],
    password: ['']
  });

  isEdit = false;
  userId?: number;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.userId = +id;
      this.usersService.getById(this.userId).subscribe(user => {
        this.form.patchValue(user);
      });
    }
  }

  save() {
    if (this.form.invalid) return;

    const data = this.form.getRawValue() as UpdateUserModel;

    if (this.isEdit && this.userId) {
      this.usersService.update(this.userId, data).subscribe(() => {
        this.router.navigate(['/users']);
      });
    } else {
      this.usersService.create(data).subscribe(() => {
        this.router.navigate(['/users']);
      });
    }
  }

}
