import { Component } from '@angular/core';
import { Nav } from "./nav/nav";
import { Content } from "./content/content";

@Component({
  selector: 'app-home',
  imports: [Nav, Content],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
