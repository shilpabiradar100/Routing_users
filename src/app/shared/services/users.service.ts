import { Injectable } from "@angular/core";
import { Iperson } from "../models/users";
import { Observable, of } from "rxjs";

@Injectable({
    providedIn:'root'
})

export class UsersService{
persons:Array<Iperson> = [
  {
    id: "1",
    name: "priti Sharma",
    role: "Frontend Developer",
    qualification: "Mca in Computer Science"
  },
  {
    id: "2",
    name: "arjun patil",
    role: "BD",
    qualification: "MCA"
  },
  {
    id: "3",
    name: "shilpa biradar",
    role: "FD",
    qualification: "B.E. in Information Technology"
  },
  {
    id: "4",
    name: "sakshi patil",
    role: "DevOps Engineer",
    qualification: "B.Sc in Computer Science"
  },
  {
    id: "5",
    name: "sahil biradar",
    role: "UI/UX Designer",
    qualification: "Diploma in Web Design"
  }
];
constructor(){

}
fetchAllUsers():Observable<Iperson[]>{
    return of(this.persons)
}
fetchUserDetails(id:string):Observable<Iperson>{
let userobj=this.persons.find(user=>{
  return user.id===id
})as Iperson
return of(userobj)
}
adduser(userobj:Iperson){
  this.persons.push(userobj)
}
updateuser(userobj:Iperson){
let getindex=this.persons.findIndex(user=>
  user.id===userobj.id)
  this.persons[getindex]=userobj
}
userremove(userobj:Iperson){
let getindex=this.persons.findIndex(user=>user.id===userobj.id)
this.persons.splice(getindex,1)
}
}