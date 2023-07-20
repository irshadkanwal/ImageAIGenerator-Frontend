import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GenerateImageModel } from '../Models/GenerateImageModel';

@Injectable({
  providedIn: 'root'
})
export class OpenAIService {
  private apiURL = "https://api.openai.com/v1/images/";
  constructor(private httpClient: HttpClient) { }

  generteImageFromOpenAI(imageSpecs:GenerateImageModel){
    return this.httpClient.post("https://api.openai.com/v1/images/generations", imageSpecs);
  }
}
