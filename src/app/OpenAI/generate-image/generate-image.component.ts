import { AfterViewInit, Component, OnInit, Renderer2, ViewChild, ViewContainerRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { GenerateImageModel } from 'src/app/Models/GenerateImageModel';
import { ImagesData } from 'src/app/Models/ImagesData';
import { OpenAIService } from 'src/app/Services/open-ai.service';
import { LoaderService } from 'src/app/Services/loader.service';

@Component({
  selector: 'app-generate-image',
  templateUrl: './generate-image.component.html',
  styleUrls: ['./generate-image.component.css']
})
export class GenerateImageComponent implements OnInit, AfterViewInit  {
  ImageSpecsForm!: FormGroup;
  generateImageResponse: ImagesData[]=[];
  selected:string="Open-API";
  @ViewChild("formComponent", { read: ViewContainerRef })
  formComponent!: ViewContainerRef;
  plateforms: any[] = [
    { value:  '0',    name: 'Stability-AI' },
    { value:  '1',    name: 'Open-API' }
  ];
selectedImageIsOf:string = "Living Room/Lounge";
selectedDesignTheme:string = "Modern";
  uploadedImageIsOfList: any[] = [
    { value:  '0',    name: 'Living Room/Lounge' },
    { value:  '1',    name: 'Dining Room' },
    { value: '2',    name: 'Kitchen' },
    { value: '3',    name: 'Bedroom' },
    { value: '4',    name: 'Bathroom' },
    { value: '5',    name: 'Walk-in Closet' },
    { value: '6',    name: 'Linen Closet' },
    { value: '7',    name: 'Home Office/Study' },
    { value: '8',    name: 'Pantry' },
    { value: '9',    name: 'Foyer/Entryway' },
    { value: '10',   name: 'Hallway' },
    { value: '11',   name: 'Basement' },
    { value: '12',   name: 'Attic' },
    { value: '13',   name: 'Garage' },
    { value: '14',   name: 'Balcony' },
    { value: '15',   name: 'Terrace/Patio' },
    { value: '16',   name: 'Loft' },
    { value: '17',   name: 'Single Room/Studio' }
  ];

  designThemesList: any[] = [
    { value: '0',  name: 'Modern'              },
    { value: '1',  name: 'Contemporary'        },
    { value: '2',   name: 'Minimalist'         },
    { value: '3',   name: 'Scandinavian'       },
    { value: '4',   name: 'Mid-Century Modern' },
    { value: '5',   name: 'Industrial'         },
    { value: '6',   name: 'Traditional'        },
    { value: '7',   name: 'Bohemian'           },
    { value: '8',   name: 'Rustic'             },
    { value: '9',   name: 'Shabby Chic'        },
    { value: '10',  name: 'French Country'     },
    { value: '11',  name: 'Art Deco'           },
    { value: '12',  name: 'Mediterranean'      },
    { value: '13',  name: 'Japanese Zen'       },
    { value: '14',  name: 'Farmhouse'          },
    { value: '15',  name: 'Coastal/Beach'      },
    { value: '16',  name: 'Eclectic'           },
    { value: '17',  name: 'Hollywood Glam'     }
  ];

constructor(private service: OpenAIService, 
  private loaderService: LoaderService, 
  private renderer: Renderer2,
  private spinner: NgxSpinnerService){
  localStorage.clear();
}
ngAfterViewInit() {
  this.loaderService.httpProgress().subscribe((status: boolean) => {
    if (status) {
      this.renderer.addClass(document.body, 'cursor-loader');
    } else {
      this.renderer.removeClass(document.body, 'cursor-loader');
    }
  });
}
  ngOnInit(): void {
    this.selected='Open-API';
    this.ImageSpecsForm = new FormGroup({
      size: new FormControl('', Validators.required),
      n:new FormControl(0, [Validators.required]),
      prompt: new FormControl('', [Validators.required]),
      uploadedImageIsOfControl:new FormControl(null, Validators.required),
      designThemeControl:new FormControl(null, Validators.required)
    });
    }

    get f(){
      return this.ImageSpecsForm.controls;
    }

    changeDesignTheme(e: any) {
      debugger;
      this.ImageSpecsForm.patchValue({
        "designThemeControl": e.value
      });
    }

    changeUploadedImageOf(e: any) {
      debugger;
      this.ImageSpecsForm.patchValue({
        "uploadedImageIsOfControl": e.value
      });
    }

    changePlatform(e: any) {
      debugger;
      if(e.value === "Open-AI"){
        //this.generateImage();
      }
    }

generateImage(){
  console.log(this.ImageSpecsForm.value);
  this.spinner.show();
    this.service.generteImageFromOpenAI(this.ImageSpecsForm.value).subscribe((res:any) => {
      debugger;
      this.generateImageResponse = res.data;
      this.spinner.hide();
      console.log(this.generateImageResponse);
    });
}
}
