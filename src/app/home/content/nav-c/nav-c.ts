import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-nav-c',
  imports: [],
  templateUrl: './nav-c.html',
  styleUrl: './nav-c.css',
})
export class NavC implements OnChanges{
  ngOnChanges(changes: SimpleChanges): void {
    this.msgArr = this.msg.split(' ');
    console.log(this.msgArr);
  }
  @Input() msg = '';
  msgArr : string[] = [];
  
}
