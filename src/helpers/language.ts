export const language = {
  delimiters: ['(', ')', '.', ',', '{', '}', ';'],
  reservedWords: ['if', 'else', 'while', 'var', 'int', 'real', '='],
  arithmeticOperators: ['+', '-', '*', '/', '^'],
  binaryOperators: ['>', '<', '>=', '<=', '==', '!='],

  spaceCaracters: [32, 10],

  testTerm: {
    isReservedWord(txt: string): boolean {
      return language.reservedWords.includes(txt)
    },

    isDelimiter(txt: string): boolean {
      return language.delimiters.includes(txt)
    },

    isArithmeticOperator(txt: string): boolean {
      return language.arithmeticOperators.includes(txt)
    },

    isBinaryOperators(txt: string): boolean {
      return language.binaryOperators.includes(txt)
    },

    isNumber(txt: string): boolean {
      let regex = /^[-+]?(\d+\.?\d*|\.\d+)$/;
      return regex.test(txt)
    },

    isLetter(txt: string): boolean {
      let regex = new RegExp("[a-zA-Z]", "g")
      return regex.test(txt)

    },

    isIdentifier(txt: string): boolean {
      let regex = /^[a-zA-Z][a-zA-Z0-9]*$/
      return regex.test(txt)
    },
  }
}

export const tokens: { [key: string]: string } = {
  ['(']: 'DELIM',
  [')']: 'DELIM',
  ['.']: 'DELIM',
  [',']: 'DELIM',
  ['{']: 'DELIM',
  ['}']: 'DELIM',
  [';']: 'DELIM',
  ['if']: 'RW_IF,',
  ['else']: 'RW_ELSE',
  ['while']: 'RW_WHILE',
  ['var']: 'RW_VAR',
  ['int']: 'RW_INT',
  ['real']: 'RW_REAL',
  ['=']: 'RW_ASSINMENT',
  ['+']: 'OP_A_ADD',
  ['-']: 'OP_A_SUB',
  ['/']: 'OP_A_DIV',
  ['*']: 'OP_A_MULT',
  ['^']: 'OP_A_PWR',
  ['>']: 'OP_B_MAJ',
  ['<']: 'OP_B_MIN',
  ['>=']: 'OP_B_MAJ_IQUAL',
  ['<=']: 'OP_B_MIN_IQUAL',
  ['==']: 'OP_B_IQUAL',
  ['!=']: 'OP_B_DIFF',
}

