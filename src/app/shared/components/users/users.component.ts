import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { Iperson } from '../../models/users';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
persons:Array<Iperson>=[];

  constructor(private _userService:UsersService) { }

  ngOnInit(): void {
this.getAllUsers()
  }
  getAllUsers(){
    this._userService.fetchAllUsers()
    .subscribe({
      next:(data)=>{
        this.persons=data
      },
      error:(err)=>{
        console.log("error")
      }
    })
  }

}
