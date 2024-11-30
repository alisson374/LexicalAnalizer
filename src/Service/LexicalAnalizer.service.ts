import { Injectable } from '@angular/core';
import language from 'src/helpers/language';

@Injectable({
  providedIn: 'root'
})

export class LexicalAnalizerService {
  code: string = ''

  arrayCode: string = ''

  currentStream: string = ''

  currentIndex: number = 0

  length: number = 0;

  tokens: string [] = []

  state = 0;

  constructor() {}

  executeAnalise(sourceCode: string): string {
    while(sourceCode.includes(" "))
      sourceCode = sourceCode.replace(" ", "")

    this.length = sourceCode.length
    this.arrayCode = sourceCode

    this.teste()

    return this.arrayCode
  }

  getPrevChar(index: number): string {
    if(index == 0)
      return this.arrayCode[0]

    return this.arrayCode[index - 1]
  }

  getNextChar(index: number): string {
    if(index == this.length)
      return this.arrayCode[index]

    return this.arrayCode[index + 1]
  }

  stateMachineAnalizer() {
    let term: string = '';
    switch (this.state) {
      case 0:
          term = this.pegaStringAteDelimitador()
        break;

      default:
        break;
    }
  }

  pegaStringAteDelimitador(): string {
    // let term = this.currentStream[this.currentIndex]
    // index
    // while(language.testTerm.isDelimiter())

    return ' '
  }

  teste() {
    console.log("delimitadores '{': " + language.testTerm.isDelimiter('{'))
    console.log("delimitadores 'r': " + language.testTerm.isDelimiter('r'))

    console.log(" ")

    console.log("palavra reservada 'if': " + language.testTerm.isReservedWord('if'))
    console.log("palavra reservada 'r': " + language.testTerm.isReservedWord('r'))

    console.log(" ")

    console.log("is letter 'r': " + language.testTerm.isLetter('r'))
    console.log("is letter '2': " + language.testTerm.isLetter('2'))

    console.log(" ")

    console.log("is number '2': " + language.testTerm.isNumber('2'))
    console.log("is number '+2': " + language.testTerm.isNumber('+2'))
    console.log("is number '-2': " + language.testTerm.isNumber('-2'))
    console.log("is number '2.9': " + language.testTerm.isNumber('2.9'))
    console.log("is number 'r': " + language.testTerm.isNumber('r'))
  }
}
