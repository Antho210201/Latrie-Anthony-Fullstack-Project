import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserListComponent implements OnInit {

  users: User[] = [];

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.userService.getAll().subscribe(data => this.users = data);
  }

  delete(id?: number) {
    if (!id) return;
    this.userService.delete(id).subscribe(() => this.load());
  }

  modify(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/users/edit', id]);
    }
  }
  
  viewProfile(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/users/profile', id]);
    }
  }


  
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' | '' = '';

  sort(column: string): void {
    if (this.sortColumn === column) {
      // Bascule entre asc / desc / neutre
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' :
                         this.sortDirection === 'desc' ? '' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.sortData();
  }

  sortData(): void {
    if (!this.sortDirection) {
      this.load(); // recharge la liste originale (ou garde l’ordre d’ajout)
      return;
    }
    this.users.sort((a: any, b: any) => {
      const aVal = this.getValue(a, this.sortColumn);
      const bVal = this.getValue(b, this.sortColumn);
      if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  getValue(obj: any, path: string) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  getSortIcon(column: string): string {
    if (this.sortColumn !== column) return 'sort-icon';
    return this.sortDirection === 'asc' ? 'sort-icon asc' :
          this.sortDirection === 'desc' ? 'sort-icon desc' : 'sort-icon';
  }



}
