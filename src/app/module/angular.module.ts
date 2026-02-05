import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatTableModule} from '@angular/material/table';
import {MatDialogModule} from '@angular/material/dialog'
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from "@angular/material/core";
import { MatRadioModule } from '@angular/material/radio';
import { MatSortModule } from "@angular/material/sort";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatIconModule } from '@angular/material/icon';

let materialarr=[
MatButtonModule,
MatFormFieldModule,
MatTableModule,
MatToolbarModule,
MatDialogModule,
MatInputModule,
MatSelectModule,
MatDatepickerModule,
MatNativeDateModule,
MatRadioModule,
MatSortModule,
MatPaginatorModule,
MatIconModule
]

@NgModule({
    declarations:[],
    exports:[CommonModule,
        ...materialarr],
    imports:
    [
        ...materialarr
       
    ],
})



export class materialmodule{}