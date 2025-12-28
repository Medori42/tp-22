import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { SmartDeviceListComponent } from './components/device-list/smart-device-list.component';
import { FormsModule } from "@angular/forms";
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from "primeng/avatar";
import { InputTextModule } from 'primeng/inputtext';
import { InputSwitchModule } from "primeng/inputswitch";
import { ImageModule } from 'primeng/image';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TagModule } from "primeng/tag";
import { DividerModule } from "primeng/divider";
import { CardModule } from "primeng/card";
import { HttpClientModule } from "@angular/common/http";
import { DialogModule } from "primeng/dialog";
import { NavbarComponent } from './components/navbar/navbar.component';
import { MenubarModule } from "primeng/menubar";
import { CategoryListComponent } from './components/categories/category-list.component';
import { AppRoutingModule } from './app-routing.module';
import { TableModule } from "primeng/table";
import { DropdownModule } from "primeng/dropdown";
import { ToastModule } from "primeng/toast";
import { FileUploadModule } from "primeng/fileupload";
import { MessageService } from "primeng/api";

/**
 * Main module of the Smart Device management application.
 *
 * @author Medori42
 */
@NgModule({
  declarations: [
    AppComponent,
    SmartDeviceListComponent,
    NavbarComponent,
    CategoryListComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
    ButtonModule,
    AvatarModule,
    InputTextModule,
    InputSwitchModule,
    ImageModule,
    TagModule,
    DividerModule,
    CardModule,
    HttpClientModule,
    DialogModule,
    MenubarModule,
    AppRoutingModule,
    TableModule,
    DropdownModule,
    ToastModule,
    FileUploadModule
  ],
  providers: [MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
