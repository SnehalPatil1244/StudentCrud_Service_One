import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IStd } from '../../model/std';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  editdata !: IStd
isInEditMode : boolean = false
@ViewChild('StdForm') StdForm !: NgForm

  constructor( private stdservice : StudentService,
               private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.stdpatchvalue()
  }
  onStdsubmit(){
    if(this.StdForm.valid){
      let stdobj : IStd = {
        ...this.StdForm.value,stdId : Date.now.toString()
      }
      this.StdForm.reset()
      this.stdservice.onstudentadd(stdobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }

  stdpatchvalue(){
    this.stdservice.EditStdSub$.subscribe({
      next : data => {
        this.editdata = data
        this.isInEditMode = true
        this.StdForm.form.patchValue(data)
      }
    })
  }
  onUpdate(){
    if(this.StdForm.valid){
      let updatedobj : IStd = {
        ...this.StdForm.value,stdId: this.editdata.stdId
      }
      this.StdForm.reset()
      this.isInEditMode = false
      this.stdservice.onstdupdate(updatedobj)
    }
  }

}
