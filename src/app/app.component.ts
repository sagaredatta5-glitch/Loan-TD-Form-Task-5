import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Loan-TD-Form-Task-5';
   @ViewChild('loanForm') loanForm!:NgForm

  onsubmit(){
    console.log(this.loanForm.value);
    
    this.loanForm.reset()
  }
}
