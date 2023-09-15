import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RootObject } from '../Models/RootObject';
import { Artifact } from '../Models/Artifact';

@Injectable({
  providedIn: 'root'
})
export class StabilityAiService {

  constructor(private httpClient: HttpClient) { }
  ImageToImage(imageToImageModel:any, engineId:string){
    let res = this.httpClient.post("https://api.stability.ai/v1/generation/stable-inpainting-512-v2-0/image-to-image", imageToImageModel);
    debugger;
    return res;
  }

  TextToImage(textToImageModel:any){
    //let res = this.httpClient.post<Artifact>("http://localhost:3000/v1/stability/texttoimage", textToImageModel);
    let res = this.httpClient.post<Artifact>("https://phpstack-945996-3742193.cloudwaysapps.com/api/v1/stability/texttoimage", textToImageModel);
    debugger;
    return res;
  }
}
