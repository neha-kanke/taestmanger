import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { EmpformComponent } from '../empform/empform.component';
import { EmpservicesService } from 'src/app/empservices.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { Iemp } from 'src/app/interface/emp';
import { StickyDirection } from '@angular/cdk/table';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  empoy: any

iseditmode:boolean=false
  displayedColumns: string[] = ["firstname", "lastname", "email", "contact", "Dateofbirth", "Experience", "Education", "Company", "Genders", "action"]
  dataSource !: Array<Iemp>;
  seraingvlau:string=''

  empobj!: any
  // dataSource = new MatTableDataSource<Iemp>();

  @ViewChild(MatSort) sort!: MatSort;
  constructor(private MAtdilong: MatDialog, private _empservice: EmpservicesService) { }


  ngOnInit(): void {
    this._empservice.getAlldata().subscribe(res => {
      this.dataSource = res
    })



    this._empservice.empobsr$.subscribe((res: any) => {
      this.dataSource = [...this.dataSource, res]

    })
    this._empservice.updateemp$
      .subscribe((updatedata: any) => {
        console.log(updatedata);
        console.log(this.dataSource);
      
        let findindex = this.dataSource.findIndex(emp => emp.empid == updatedata.empid)
        this.dataSource[findindex] = updatedata
        this.dataSource = [...this.dataSource]
      

        

      })
  }

  onaddemploy() {
    console.log("hello neha");
    let configeref = new MatDialogConfig
    configeref.disableClose=true
    // configeref.width="500px",
    // configeref.height="70vh"
    let confrence = this.MAtdilong.open(EmpformComponent, configeref)
  }

  oneditemp(id: any) {
    console.log(id);
    this.empobj = this.dataSource.find((ele: any) => {
      if (ele.empid === id) {
        return ele
      }
    })

    this.iseditmode = true;
    const dialogConf = {
      data: {...this.empobj,isInEditMode: this.iseditmode},
    }
  const dialogRef =  this.MAtdilong.open(EmpformComponent, dialogConf)
    dialogRef.afterClosed().subscribe(res =>{
      this.iseditmode = false;
    })

  }

ondeletebtn(empid:any){
 
this.dataSource= this.dataSource.filter(emp=>emp.empid!==empid)

}
applyFilter(event:Event){
  let filtervalue=  (event.target as HTMLInputElement).value
this.dataSource=[...this.dataSource.filter(emp=>emp.firstname.includes(filtervalue))]
this.dataSource=this.dataSource

}
}
