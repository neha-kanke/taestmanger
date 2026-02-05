import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { Data } from '@angular/router';
import { EmpservicesService } from 'src/app/empservices.service';
import { Iemp } from 'src/app/interface/emp';
import { UuidService } from 'src/app/services/uuid.service';

@Component({
  selector: 'app-empform',
  templateUrl: './empform.component.html',
  styleUrls: ['./empform.component.scss']
})
export class EmpformComponent implements OnInit {
  empform !: FormGroup
  editobj !: Iemp
  iseditmode:boolean=false
  selectedDate: Date = new Date();
    disableSelect = new FormControl(false);

  constructor(private empservie: EmpservicesService, private uidservice: UuidService,

    @Inject(MAT_DIALOG_DATA) private getdata: any,private matdilog:MatDialog
  ) {
    this.createempform()
    console.log(this.getdata);
    this.editobj = getdata
    this.empform.patchValue(getdata)
  }

  ngOnInit(): void {
    
    this.iseditmode = this.getdata.isInEditMode
    console.log("this.getdata", this.iseditmode);
  }


  createempform() {
    this.empform = new FormGroup({
      firstname: new FormControl(null, [Validators.required]),
      lastname: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      contact: new FormControl(null, [Validators.required]),
      Dateofbirth: new FormControl(null, [Validators.required]),
      Experience: new FormControl(null, [Validators.required]),
      Education: new FormControl(null, [Validators.required]),
      Company: new FormControl(null, [Validators.required]),
      Genders: new FormControl(null, [Validators.required])
    })
  }

  onemp() {
if(this.empform.valid){
let newobj = { ...this.empform.value, empid: this.uidservice.uuidv4() }
      this.empservie.addNewEmp(newobj)
      this.empform.reset()
}
    
     


  }

  onupdatemep(){
    let updatevalue={...this.empform.value,empid:this.editobj.empid}
      this.empservie.updateemp(updatevalue)
  }


  oncancel(){
    this.matdilog.closeAll()
    this.iseditmode=false
  }



  

}
