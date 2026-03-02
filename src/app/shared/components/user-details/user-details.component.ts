import { Component, OnInit } from '@angular/core';
import { Iperson } from '../../models/users';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {
  id!:string
  persons!:Iperson

  constructor(private _routes:ActivatedRoute,
    private _userService:UsersService,
    private router:Router
  ) { }

  ngOnInit(): void {
    console.log(this._routes);
    this.id=this._routes.snapshot.params['id']
    if(this.id){
      this._userService.fetchUserDetails(this.id)
      .subscribe({
        next:(data)=>{
          this.persons=data
        },
        error:err=>{
          console.log("error")
        }
      })
    }

  }
  onRemove(){
    this._userService.userremove(this.persons)
    this.router.navigate(['users'])

  }

}
