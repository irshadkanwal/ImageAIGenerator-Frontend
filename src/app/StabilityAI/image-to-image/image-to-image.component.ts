import { AfterViewInit, Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DomSanitizer } from '@angular/platform-browser';
import { LoaderService } from 'src/app/Services/loader.service';
import { StabilityAiService } from 'src/app/Services/stability-ai.service';
import { RootObject } from 'src/app/Models/RootObject';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-image-to-image',
  templateUrl: './image-to-image.component.html',
  styleUrls: ['./image-to-image.component.css']
})
export class ImageToImageComponent implements OnInit, AfterViewInit  {
  ImageToImageSpecsForm!: FormGroup;
  imageURL!: string;
  rootObject!:RootObject;
  selectedImage!:File;
  selectedImage1!:any;
  generatedImage!:any;
  imageFile!: File;
  isSubmitted = false;
  concatenatedPrompt!:string;
  text_prompts: any[][]=[];
  @ViewChild('initImageInput')
myInputVariable!: ElementRef;
defaultImage:string='http://placehold.it/180';
selectedEngineId:string='stable-diffusion-xl-beta-v2-2-2';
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
constructor(private service: StabilityAiService, 
  private loaderService: LoaderService, 
  private renderer: Renderer2,
  private _fb: FormBuilder,
  private _sanitizer: DomSanitizer,
  private spinner: NgxSpinnerService){
    this.ImageToImageSpecsForm = this._fb.group({
      image_strength: [0.35, Validators.required],
      init_image_mode: ['IMAGE_STRENGTH', Validators.required],
      init_image: [null],
      text_prompts: this._fb.array([
        this.createTextPrompt()
      ], Validators.minLength(1)),
      cfg_scale: [7, Validators.required],
      clip_guidance_preset: ['FAST_BLUE', Validators.required],
      sampler: ['K_DPM_2_ANCESTRAL', Validators.required],
      samples: [1, Validators.required],
      steps: [20, Validators.required],
      uploadedImageIsOfControl:['Living Room/Lounge', Validators.required],
      designThemeControl:['Modern', Validators.required]
    });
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
    }

    changeDesignTheme(e: any) {
      debugger;
      this.ImageToImageSpecsForm.patchValue({
        "designThemeControl": e.value
      });
    }

    changeUploadedImageOf(e: any) {
      debugger;
      this.ImageToImageSpecsForm.patchValue({
        "uploadedImageIsOfControl": e.value
      });
    }
    changeEngineId(e: any) {
      debugger;
      this.selectedEngineId = e.value;
    }
    resetImageInput() {
      console.log(this.myInputVariable.nativeElement.files);
      this.myInputVariable.nativeElement.value = "";
      console.log(this.myInputVariable.nativeElement.files);
  }
    // onFileChanged(e:Event) {
    //   const target= e.target as HTMLInputElement;
    //   this.imageFile = (target.files as FileList)[0];
    //   debugger;
    //        const reader = new FileReader();
    //     reader.onload = e => this.selectedImage1 = reader.result;

    //     reader.readAsDataURL(this.imageFile);
    // }

    onFileChanged(event: any) {
      const file: File = event.target.files[0];
    debugger;
    this.imageFile = file;
      // Create an image element
      const img = new Image();
    
      // Set up an onload event handler to get image details once it's loaded
      img.onload = () => {
        debugger;
        // Access the image width and height properties
        const width = img.width;
        const height = img.height;
        if(height%64 !== 0){
          alert("Image height must be a multiple of 64. Like 64, 128, 256, 512 etc");
          return;
        } 
        
        if(width % 64 !== 0){
          alert("Image width must be a multiple of 64. Like 64, 128, 256, 512 etc");
          return;
        }
        // Log or use the width and height values as required
        console.log('Image width:', width);
        console.log('Image height:', height);
      };
    
      // Load the selected file as the image source
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedImage1 = e.target.result;
      };
      reader.readAsDataURL(file);
    }    

  createTextPrompt() {
    return this._fb.group({
      text: ['', Validators.required],
      weight: [1, Validators.required]
    });
  }

  get textPrompts(): FormArray {
    return this.ImageToImageSpecsForm.get('text_prompts') as FormArray;
  }

  addTextPrompt() {
    this.textPrompts.push(this.createTextPrompt());
  }

  removeTextPrompt(index: number) {
    this.textPrompts.removeAt(index);
  }

  submitForm() {
    debugger;
    if(!this.imageFile){
      alert("Please select an initial image");
      return;
    }
    else{
    if(this.selectedEngineId){
    if (this.ImageToImageSpecsForm.valid) {
      this.spinner.show();
      const formDataActual = this.ImageToImageSpecsForm.value;
      var myHeaders = new Headers();
      myHeaders.append("Accept", "application/json");
      myHeaders.append("Authorization", "Bearer sk-PBERdWF0NqFwHopdupMTRcobixUnZj1IADvBTfZ02pSg8Ia5");
      myHeaders.append("Cookie", "__cf_bm=v4tqDkDBC3z6qTeDYoEdtalYQI6jtR3uHKhLw_dq9JE-1688471950-0-AYby/oBHdN5lS6dcDj13ONy3khywlc4MAo/d04Bq9nyTnck2090Vc4310KXh0qM7oPnTYJTyJWi7jpdO2lq5QVc=");
      debugger;
      var formdata = new FormData();
      // for(let i=0;i<formDataActual.text_prompts.length;i++){
      //   formdata.append("text_prompts["+i+"][text]", formDataActual.text_prompts[i].text);
      //   formdata.append("text_prompts["+i+"][weight]", formDataActual.text_prompts[i].weight);
      // }
      formdata.append("image_strength", formDataActual.image_strength);
      formdata.append("init_image", this.imageFile);
      formdata.append("init_image_mode", formDataActual.init_image_mode);
      formdata.append("cfg_scale", formDataActual.cfg_scale);
      formdata.append("text_prompts[0][text]", "Generate a "+formDataActual.uploadedImageIsOfControl+" of " +formDataActual.designThemeControl +" "+ formDataActual.text_prompts[0].text);
      formdata.append("text_prompts[0][weight]", formDataActual.text_prompts[0].weight);
      formdata.append("clip_guidance_preset", formDataActual.clip_guidance_preset);
      formdata.append("sampler", formDataActual.sampler);
      formdata.append("samples", formDataActual.samples);
      formdata.append("steps", formDataActual.steps);
      this.concatenatedPrompt = "Generate a "+formDataActual.uploadedImageIsOfControl+" of " +formDataActual.designThemeControl +" "+ formDataActual.text_prompts[0].text;
      var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata
      };
      
      fetch("https://api.stability.ai/v1/generation/"+this.selectedEngineId+"/image-to-image", requestOptions)
        .then(response => {
          response.json().then(res=>{
            debugger;
            this.generatedImage = "data:image/png;base64, " + res["artifacts"][0].base64;
            this.spinner.hide();
            this.isSubmitted = true;
          });
        }
        )
        .then(result =>{ 
          var a = result;
        })
        .catch(error => console.log('error', error));
          } else {
      // Handle form validation errors
    }
    
  }
  else{
    alert("Please select engine id.");
  }
}
  }
  onImageLoad(evt:any) {
    debugger;
    if (evt && evt.target) {
      const width = evt.target.naturalWidth;
      const height = evt.target.naturalHeight;
      const square = height === width ? true : false;
      if(square && height%64===0 && width%64===0){
        //this.selectedImage1 = evt.target.result;
      }
      else{
        if(evt.target.currentSrc !== 'http://placehold.it/180'){
        this.selectedImage1='';
        this.resetImageInput();
        alert("Image height & width must be a multiple of 64. Like 64, 128, 256, 512 etc");
        return;
      }
    }
    }
  }
    get f(){
      return this.ImageToImageSpecsForm.controls;
    }
}
