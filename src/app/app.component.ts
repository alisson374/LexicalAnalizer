import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup } from '@angular/forms';
import { ParsedTokens } from 'src/helpers/parsedTokens';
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
  tokenTable: ParsedTokens[] = []

  constructor(private formBuilder: FormBuilder, private lexicalAnalizer: LexicalAnalizerService) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      code: [""],
      parsedCode: [""]
    })
  }

  executeAnalizer() {
    this.sourceCode = this.form.get('code')?.value.toString()
    this.tokenTable = this.lexicalAnalizer.executeAnalise(this.sourceCode)
    let print: string = ''
    this.form.get('parsedCode')?.reset()
    this.tokenTable.forEach(t => {
      print += `' ${t.lexema} '` + ': ' + t.token + '\n'
    })

    this.form.get('parsedCode')?.setValue(print)

  }
}
