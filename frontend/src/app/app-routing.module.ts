import { NgModule } from '@angular/core';
import { RouterModule, Routes } from "@angular/router";
import { CategoryListComponent } from "./components/categories/category-list.component";
import { SmartDeviceListComponent } from "./components/device-list/smart-device-list.component";

const routes: Routes = [
  { path: 'categories', component: CategoryListComponent },
  { path: 'devices', component: SmartDeviceListComponent },
  { path: '', redirectTo: 'devices', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
