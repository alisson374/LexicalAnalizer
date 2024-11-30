import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup } from '@angular/forms';
import { LexicalAnalizerService } from 'src/Service/LexicalAnalizer.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'lexicalAnalizer';
  form!: FormGroup
  sourceCode: string = ""
  constructor(private formBuilder: FormBuilder, private lexicalAnalizer: LexicalAnalizerService) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      code: [""],
      parsedCode: [""]
    })
  }

  getText() {
    this.sourceCode = this.form.get('code')?.value.toString()
    this.form.get('parsedCode')?.setValue(this.lexicalAnalizer.executeAnalise(this.sourceCode))

  }
}
