import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserType } from '../../models/user-type';
import { UserTypeService } from '../../services/user-type.service';

@Component({
  selector: 'app-type-list',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './type-list.html',
  styleUrl: './type-list.css',
})
export class TypeListComponent implements OnInit{

  types: UserType[] = [];
  
  constructor(
    private typeService: UserTypeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.load();
  }
  
  load() {
    this.typeService.getAll().subscribe(data => this.types = data);
  }
  
  delete(id?: number) {
    if (!id) return;
    this.typeService.delete(id).subscribe(() => this.load());
  }

  modify(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/types/edit', id]);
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
    this.types.sort((a: any, b: any) => {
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
