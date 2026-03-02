import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { Iperson } from '../../models/users';
import { ActivatedRoute, Router, Routes } from '@angular/router';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  isinEdit:boolean=false
  id!:string
  userForm!:FormGroup
  edituser!:Iperson

  constructor(private _userService:UsersService,
    private _router:Router,
    private _routes:ActivatedRoute,
    private _uuid:UuidService
  ) { }

  ngOnInit(): void {
this.createuserForm()
this.getuserParams()
  }
  createuserForm(){
    this.userForm=new FormGroup({
      name:new FormControl(null,[Validators.required]),
      role:new FormControl(null,[Validators.required])
    })
  }
  onuserAdd(){
    if(this.userForm.valid){
      let obj:Iperson={...this.userForm.value,id:this._uuid.Uuid}
      console.log(obj)
      this.userForm.reset()
      this._userService.adduser(obj)
      this._router.navigate(['users'])
    }
  }
  onupdate(){
    if(this.userForm.valid){
      let updateduser={...this.userForm.value,id:this.id}
      console.log(updateduser)
      this.userForm.reset()
      this._userService.updateuser(updateduser)
      this._router.navigate(['users'])
    }

  }
  getuserParams(){
    this.id=this._routes.snapshot.params['id']
    if(this.id){
      this.isinEdit=true
      this._userService.fetchUserDetails(this.id)
      .subscribe({
        next:(data)=>{
          this.edituser=data
          this.userForm.patchValue(this.edituser)
        },
        error:err=>{
          console.log("error")
        }
      })
    }
  }

}
