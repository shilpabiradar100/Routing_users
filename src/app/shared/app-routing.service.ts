import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { ProductsComponent } from "./components/products/products.component";
import { UsersComponent } from "./components/users/users.component";
import { FairsComponent } from "./components/fairs/fairs.component";
import { UserDetailsComponent } from "./components/user-details/user-details.component";
import { UserFormComponent } from "./components/user-form/user-form.component";

const routes:Routes=[
    {
        path:'',
        component:HomeComponent
    },
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'home',
        component:HomeComponent
    },
    
    {
        path:'users/adduser',
        component:UserFormComponent
    },
     {
        path:'users/:id',
        component:UserDetailsComponent
    },
    {
        path:'users/:id/edit',
        component:UserFormComponent
    },
    {
        path:'users',
        component:UsersComponent
    },

    {
        path:'products',
        component:ProductsComponent
    },
    {
        path:'fairs',
        component:FairsComponent
    }
    
]

@NgModule({
    imports:[
        RouterModule.forRoot(routes)
    ],
    exports:[

    ]
})
export class AppRoutingService{

}