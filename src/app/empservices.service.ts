import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { emp, Iemp } from './interface/emp';



@Injectable({
  providedIn: 'root'
})
export class EmpservicesService {


  emparr: Array<Iemp> = [

    {
      firstname: "neha",
      lastname: "kanke",
      email: "nehaknake@gmail.com",
      contact: 9325793540,
      Dateofbirth: 3 / 3 / 6,
      Experience: 3,
      Education: "bsc",
      Company: "gdigit infiotsh",
      Genders: emp.male,
      empid: "a278315-6ea8-4ede-a193-95a08a2007cc",
    }
  ]


  private sendempsubject$: Subject<Iemp> = new Subject<Iemp>()
  empobsr$ = this.sendempsubject$.asObservable()
  private updateempsubjexct$: Subject<Iemp> = new Subject<Iemp>()
  updateemp$ = this.updateempsubjexct$.asObservable()
  private deletdempsubject$: Subject<any>= new Subject<any>()
  deletedemp$= this.deletdempsubject$.asObservable()


  constructor() { }


  getAlldata(): Observable<Iemp[]> {
    return of(this.emparr)
  }


  addNewEmp(newEmp: Iemp) {
    this.sendempsubject$.next(newEmp)
 
  }
  updateemp(updateobj: Iemp) {
      this.updateempsubjexct$.next(updateobj)
  }
  deletedemp(id:any){
     this.deletdempsubject$.next(id)
  }



  

}
