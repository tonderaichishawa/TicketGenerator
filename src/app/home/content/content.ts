import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { Data } from "./data/data";
import { NavC } from "./nav-c/nav-c";

@Component({
  selector: 'app-content',
  imports: [Data, NavC],
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content{
  data : string = '';
  getData(event: any){
    this.data = event;
  }
}
