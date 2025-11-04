import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserType } from '../../models/user-type';
import { UserTypeService } from '../../services/user-type.service';

@Component({
  selector: 'app-type-form',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './type-form.html',
  styleUrl: './type-form.css',
})
export class TypeFormComponent implements OnInit {

  type: UserType = { name: '' };

  constructor(
    private typeService: UserTypeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("id");
    if (id){
      this.typeService.getById(+id).subscribe(t => this.type = t);
    }
  }

  save() {
    this.typeService.save(this.type).subscribe(() => {
      this.router.navigate(['/types']);
    });
  }

  cancel() {
    this.router.navigate(['/types']);
  }

}
