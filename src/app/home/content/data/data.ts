import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data',
  imports: [CommonModule, FormsModule],
  templateUrl: './data.html',
  styleUrl: './data.css',
})
export class Data {
  @Output() ticket = new EventEmitter<string>();
  hey = new Date();
  date : string[] = [];
  preview: string | ArrayBuffer | null = null;
  avatarJson: any = null;
  noDisplay : boolean = true;
  name : string = '';
  email : string = '';
  git : string = '';
  imgStatus : boolean = false;
  disError : boolean = false;
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.preview = reader.result;

      // Store image in JSON
      this.avatarJson = {
        name: file.name,
        type: file.type,
        size: file.size,
        data: reader.result  // Base64 string
      };

      console.log("Avatar stored as JSON:", this.avatarJson);
    };

    reader.readAsDataURL(file); // Convert to Base64
    this.imgStatus = true;
  }
  Process(){
    if (this.name == '' || this.email == '' || this.git == ''){
      this.disError = true;
    } else {
      this.noDisplay = false;
      let data = this.name + ' ' + this.email;
      this.ticket.emit(data);
      this.date.push(this.getMonthName(this.hey.getMonth()));
      this.date.push('' + this.hey.getDate());
      this.date.push('' + this.hey.getFullYear());
    }
  }
  getMonthName(monthNumber: number): string {
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    return months[monthNumber - 1]; // because months start from index 0
  }
}