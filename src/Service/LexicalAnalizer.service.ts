import { Injectable } from '@angular/core';
import { language, tokens} from 'src/helpers/language';
import { ParsedTokens } from 'src/helpers/parsedTokens';

@Injectable({
  providedIn: 'root'
})

export class LexicalAnalizerService {
  code: string = ''

  arrayCode: string = ''

  currentStream: string = ''

  currentIndex: number = 0

  length: number = 0;

  tokenTable: ParsedTokens[] = []
  terms: string[] = []

  constructor() {}

  executeAnalise(sourceCode: string): ParsedTokens[] {

    this.length = sourceCode.length
    this.terms = this.preProcessor(sourceCode)

    this.terms.forEach(t => {
      // console.log(t)
      this.stateMachineAnalizer(t, 2)
    })

    return this.tokenTable
  }

  preProcessor(sourceCode: string): string [] {
    let terms: string[] = []
    let token: string = ''
    for (let index = 0; index < sourceCode.length; index++) {
      if(!language.spaceCaracters.includes(sourceCode.charCodeAt(index))) {
        token = token.trim() + sourceCode[index]
      } else {
        terms.push(token)
        token = ''
      }
    }

    if(token != '')
      terms.push(token.trim())

    return terms
  }

  stateMachineAnalizer(term: string, state: number) {
    while(state != -1) {
      switch (state) {
        case 1:
          this.setKnowTokenTable(term)
          state = -1
          break

        case 2:
          state = this.isKnowToken(term) ? 1 : 3
          break

        case 3:
          state = language.testTerm.isIdentifier(term) ? 1 : 4
          break

        case 4:
          state = term.length == 1 ? 5 : 6
          break;

        case 5:
          this.setStrangerTokenTable(term)
          state = -1
          break

        case 6:
          this.stateMachineString(term, 1)
          state = -1
          break

        default:
          console.error('estado nao tratado')
          break
      }
    }

  }

  stateMachineString(term: string, state: number) {
    let separatedTerm: string[] = []

    while(state != -1) {
      switch (state) {
        case 1:
          separatedTerm = this.splitTermBySeparator(term)
          state = 2
          break

        case 2:
          separatedTerm = this.fixBinaryOp(separatedTerm)
          state = 3
          break

        case 3:
          separatedTerm = this.fixNumbers(separatedTerm)
          state = 4
          break

        case 4:
          separatedTerm.forEach(s => this.stateMachinePrimal(s, 2))
          state = -1
          break

        default:
          console.error('estado nao tratado')
          break
      }
    }
  }

  stateMachinePrimal(term: string, state: number) {
    while(state != -1) {
      switch (state) {
        case 1:
          this.setKnowTokenTable(term)
          state = -1
          break

        case 2:
          state = this.isKnowToken(term) ? 1 : 3
          break

        case 3:
          state = language.testTerm.isIdentifier(term) ? 1 : 4
          break

        case 4:
          this.setStrangerTokenTable(term)
          state = -1
          break

        default:
          console.error('estado nao tratado')
          break
      }
    }
  }

  isKnowToken(term: string): boolean {
    if(language.testTerm.isDelimiter(term) ||
       language.testTerm.isArithmeticOperator(term) ||
       language.testTerm.isBinaryOperators(term) ||
       language.testTerm.isReservedWord(term) ||
       language.testTerm.isNumber(term))
      return true

    return false
  }

  splitTermBySeparator(term: string): string[] {
    const separateChar: string[] = []
    let pushTerm = ''
    let betweenTerm = ''
    let startIndex = 0

    const isSeparator = (st: string, i: number) => {
      let nextChar = this.getNextChar(term, i)

      if((language.testTerm.isDelimiter(st) && st != '.') ||
          language.testTerm.isArithmeticOperator(st) ||
          language.testTerm.isBinaryOperators(st))
        return true

      if(st == '!')
        return true

      if(st == '=' && (i == (term.length -1)))
        return true

      if(st == '=' && (nextChar != '='))
        return true

      return false
    }

    if(isSeparator(term[0], 0)) {
      separateChar.push(term[0])
      startIndex = 1
    }

    for (let index = startIndex; index < term.length; index++) {
      pushTerm += term[index]
      if(isSeparator(pushTerm, index)) {
        separateChar.push(pushTerm)
        pushTerm = ''

      } else if(isSeparator(term[index], index)) {
        if(betweenTerm != '') {
          separateChar.push(betweenTerm)
          betweenTerm = ''
        }
        separateChar.push(term[index])
        pushTerm = ''


      } else if (index == (term.length - 1)){
        separateChar.push(pushTerm)
      } else {
        betweenTerm = pushTerm
      }
    }
    // separateChar.forEach(s => console.log(s))
    return separateChar

  }

  fixBinaryOp(separatedTerm: string []): string[] {
    const termsWithFixedOp: string[] = []
    let pushTerm = ''
    let nextChar = ''
    for (let index = 0; index < separatedTerm.length; index++) {
      nextChar = separatedTerm[index + 1]
      if((separatedTerm[index] == '>' || separatedTerm[index] == '<' || separatedTerm[index] == '!') &&
        (index != (separatedTerm.length - 1)) && separatedTerm[index + 1] == '=') {
          termsWithFixedOp.push(separatedTerm[index] + separatedTerm[index + 1])
          index += 1
        }
      else
        termsWithFixedOp.push(separatedTerm[index])
    }
    // termsWithFixedOp.forEach(s => console.log(s))
    return termsWithFixedOp
  }

  fixNumbers(separatedTerm: string []): string[] {
    let finalArray: string[] = []

    for (let index = 0; index < separatedTerm.length; index++) {
      if((separatedTerm[index] == "-") || (separatedTerm[index] == "+")) {
        if(index != (separatedTerm.length - 1) && language.testTerm.isNumber(separatedTerm[index + 1])) {

          if(index != 0 && language.testTerm.isNumber(separatedTerm[index - 1])) {
            finalArray.push(separatedTerm[index])
            continue
          }

          finalArray.push(separatedTerm[index] + separatedTerm[index + 1])
          index += 1
        }
      } else {
        finalArray.push(separatedTerm[index])
      }

    }

    return finalArray
  }

  setKnowTokenTable(lexema: string) {
    let token: string

    if(language.testTerm.isIdentifier(lexema) &&
       !language.testTerm.isReservedWord(lexema))
      token = 'ID'
    else if(language.testTerm.isNumber(lexema))
      token = 'NUM'
    else
      token = tokens[lexema]

    this.tokenTable.push({
      lexema: lexema,
      token: token
    })
  }

  setStrangerTokenTable(lexema: string) {
    this.tokenTable.push({
      lexema: lexema,
      token: 'STRANGER_TOKEN'
    })
  }

  getPrevChar(index: number): string {
    if(index == 0)
      return this.arrayCode[0]

    return this.arrayCode[index - 1]
  }

  getNextChar(arrayCode: string, index: number): string {
    if(index == arrayCode.length)
      return arrayCode[index]

    return arrayCode[index + 1]
  }
  //==================================================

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

    console.log(" ")
  }
}
