import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
    {
        component:HomeComponent,
        path:"",
        title: "Home"
    },
    {
        component:AboutComponent,
        path:"about",
        title:"About"
    },
    {
        component:GalleryComponent,
        path:"gallery",
        title:"Gallery"
    },
    {
        component:ContactComponent,
        path:"contact",
        title:"Contact"
    }
];
