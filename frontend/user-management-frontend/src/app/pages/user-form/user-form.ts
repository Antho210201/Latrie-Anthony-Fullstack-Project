import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { User } from '../../models/user';
import { UserType } from '../../models/user-type';
import { UserService } from '../../services/user.service';
import { UserTypeService } from '../../services/user-type.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserFormComponent implements OnInit {
  
  user: User = { firstName: '', lastName: '', email: ''};
  types: UserType[] = [];

  constructor(
    private userService: UserService,
    private typeService: UserTypeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("id");
    if (id){
      this.userService.getById(+id).subscribe(u => this.user = u);
    }
    this.typeService.getAll().subscribe(t => this.types = t);
  }

  save() {
    this.userService.save(this.user).subscribe(() => {
      this.router.navigate(['/users']);
    });
  }

  cancel() {
    this.router.navigate(['/users']);
  }
}
