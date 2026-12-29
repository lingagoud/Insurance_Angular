import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerVehiclePolicyService {
  url=environment.apiUrl+'/api/Customer/'
  httpOptions={headers:new HttpHeaders({'Content-type':'application/json'})}
    constructor(private httpclient:HttpClient) { }
  getDetails(email:string):Observable<any>{
    return this.httpclient.get<any[]>(this.url+'GetCustomerVehiclePolicy/'+email)
  }
 }
