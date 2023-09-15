import { AfterViewInit, Component, OnInit, Renderer2 } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DomSanitizer } from '@angular/platform-browser';
import { LoaderService } from 'src/app/Services/loader.service';
import { StabilityAiService } from 'src/app/Services/stability-ai.service';
import { RootObject } from 'src/app/Models/RootObject';
import { Artifact } from 'src/app/Models/Artifact';
import { environment } from 'src/app/environments/environment.prod';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-text-to-image',
  templateUrl: './text-to-image.component.html',
  styleUrls: ['./text-to-image.component.css']
})

export class TextToImageComponent implements OnInit, AfterViewInit  {
  TextToImageSpecsForm!: FormGroup;
  imageURL!: string;
  rootObject!:RootObject;
  selectedImage!:File;
  selectedImage1!:any;
  generatedImage!:any;
  hiddenDownloadBtn:boolean = true;
  imageFile!: File;
  isSubmitted = false;
  concatenatedPrompt!:string;
  responseError!:string;
  environmentName!: boolean;
  selectedEngineId:string='stable-diffusion-xl-beta-v2-2-2';
  text_prompts: any[][]=[];
  imageList: string[] = [];
  images: any[] = [];
  imageResolutionsList: number[] = [];
  engineIDs: any[] = [
    { value:  'esrgan-v1-x2plus',    name: 'Real-ESRGAN x2' },
    { value:  'stable-diffusion-v1',    name: 'Stable Diffusion v1.4' },
    { value: 'stable-diffusion-v1-5',    name: 'Stable Diffusion v1.5' },
    { value: 'stable-diffusion-512-v2-0',    name: 'Stable Diffusion v2.0' },
    { value: 'stable-diffusion-768-v2-0',    name: 'Stable Diffusion v2.0-768' },
    { value: 'stable-diffusion-depth-v2-0',    name: 'Stable Diffusion v2.0-depth' },
    { value: 'stable-diffusion-512-v2-1',    name: 'Stable Diffusion v2.1' },
    { value: 'stable-diffusion-768-v2-1',    name: 'Stable Diffusion v2.1-768' },
    { value: 'stable-diffusion-xl-beta-v2-2-2',    name: 'Stable Diffusion v2.2.2-XL Beta' },
    { value: 'stable-diffusion-x4-latent-upscaler',    name: 'Stable Diffusion x4 Latent Upscaler' },
    { value: 'stable-inpainting-v1-0',    name: 'Stable Inpainting v1.0' },
    { value: 'stable-inpainting-512-v2-0',    name: 'Stable Inpainting v2.0' }
    ];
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
selected!:'1';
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

  homeTypesList: any[] = [
    { value: '0',  name: 'General'              },
    { value: '1',  name: 'Tiny House'           },
    { value: '2',   name: 'Studio Apartment'    },
    { value: '3',   name: '1 Bedroom Apartment' },
    { value: '4',   name: 'Campervan'           },
    { value: '5',   name: 'Small Cabin'         },
    { value: '6',   name: 'Guest House'         },
    { value: '7',   name: 'Container Home'      }
  ];
constructor(private service: StabilityAiService, 
  private loaderService: LoaderService, 
  private renderer: Renderer2,
  private _fb: FormBuilder,
  private spinner: NgxSpinnerService){
    this.TextToImageSpecsForm = this._fb.group({
      height: [512, Validators.required],
      width: [512, Validators.required],
      text_prompts: this._fb.array([
        this.createTextPrompt()
      ], Validators.minLength(1)),
      cfg_scale: [7, Validators.required],
      clip_guidance_preset: ['FAST_BLUE', Validators.required],
      sampler: ['K_DPM_2_ANCESTRAL', Validators.required],
      samples: [1, Validators.required],
      steps: [50, Validators.required],
      room_type:['Living Room/Lounge', Validators.required],
      interior_style:['Modern', Validators.required],
      home_type:['General', Validators.required]
    });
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
    this.responseError = "";
    this.environmentName = environment.name=='PROD'?true:false;

      for (let i = 512; i <= 1024; i += 64) {
        this.imageResolutionsList.push(i);
      }
    }

    changeDesignTheme(e: any) {
      this.TextToImageSpecsForm.patchValue({
        "interior_style": e.target.value
      });
    }

    changeHomeType(e: any) {
      this.TextToImageSpecsForm.patchValue({
        "home_type": e.target.value
      });
    }

    changeUploadedImageOf(e: any) {
      this.TextToImageSpecsForm.patchValue({
        "room_type": e.target.value
      });
    }


    changeImageWidth(e: any) {
      this.TextToImageSpecsForm.patchValue({
        "width": +e.target.value
      });
    }

    changeImageHieght(e: any) {
      this.TextToImageSpecsForm.patchValue({
        "height": +e.target.value
      });
    }

    changeEngineId(e: any) {
      debugger;
      this.selectedEngineId = e.value;
    }

  

  createTextPrompt() {
    return this._fb.group({
      text: ['', Validators.required],
      weight: [1, Validators.required]
    });
  }

  get textPrompts(): FormArray {
    return this.TextToImageSpecsForm.get('text_prompts') as FormArray;
  }

  addTextPrompt() {
    this.textPrompts.push(this.createTextPrompt());
  }
  getDownloadLink(base64Data: string): string {
    return 'data:image/png;base64,' + base64Data;
  }

  removeTextPrompt(index: number) {
    this.textPrompts.removeAt(index);
  }

  submitForm() {
    this.responseError  = '';
    if (!this.selectedEngineId) {
      alert("Please select an engine id");
      return;
    }
    
  
    if (!this.TextToImageSpecsForm.valid) {
      return;
    }
  
    this.spinner.show();
  
    const formData = this.TextToImageSpecsForm.value;
    const originalPrompt = formData.text_prompts[0].text;
  
    const concatenatedPrompt = `Generate a ${formData.room_type} of ${formData.interior_style} theme for ${formData.home_type} and ${formData.text_prompts[0].text}`;
    formData.text_prompts[0].text = concatenatedPrompt;
  
    const formDataForRequest = {
      engine_id: this.selectedEngineId,
      room_type: formData.room_type,
      interior_style: formData.interior_style,
      home_type: formData.home_type,
      cfg_scale: formData.cfg_scale,
      clip_guidance_preset: formData.clip_guidance_preset,
      height: formData.height,
      width: formData.width,
      sampler: formData.sampler,
      samples: formData.samples,
      steps: formData.steps,
      text_prompts: formData.text_prompts
    };
  
    this.service.TextToImage(formDataForRequest).subscribe(
      (res : Artifact) => {
        debugger;
    
    
        //this.generatedImage = "data:image/png;base64, " + res.artifacts[0].base64;
        //this.hiddenDownloadBtn = this.generatedImage.length < 1;
       this.images = res.artifacts;
        this.spinner.hide();
        this.isSubmitted = true;
        formData.text_prompts[0].text = originalPrompt;
      },
      (error) => {
        this.spinner.hide();
        this.isSubmitted = false;
        this.responseError = error.error.message;
      },
      () => {
        // 'onCompleted' callback.
        // No errors, route to a new page here
      }
    );
  }
  
  
    get f(){
      return this.TextToImageSpecsForm.controls;
    }
}
