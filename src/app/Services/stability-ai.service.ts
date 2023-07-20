import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RootObject } from '../Models/RootObject';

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

  TextToImage(textToImageModel:any, engineId:string){
    let res = this.httpClient.post<RootObject>("https://api.stability.ai/v1/generation/"+engineId+"/text-to-image", textToImageModel);
    debugger;
    return res;
  }
}
