import { Component, OnInit } from '@angular/core';
import { IStd } from '../../model/std';
import { StudentService } from '../../services/student.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
StdArr !: IStd[]
  constructor( private studentservice : StudentService ,
               private matdialog : MatDialog,
               private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.studentservice.fetchstudents()
    .subscribe({
      next : data => {
        this.StdArr = data
      }
    })
  }
  onRemove(stdId : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove The Id ${stdId}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.studentservice.onRemoveStd(stdId)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)
        })
      }
    })

  }
  onEdit(std : IStd){
    this.studentservice.EditStdSub$.next(std)
  }
  trackByfun(index:number, std : IStd){
    return std.stdId
  }

}
