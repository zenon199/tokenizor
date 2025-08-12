
function tokenizor(input) {
    const str = input.trim();

    const asciiVal = Array.from(str).map(c => c.charCodeAt(0));

    const tokenSize = 3;
    const token = [];

    for (let i = 0; i < asciiVal.length; i += tokenSize) {
        const chunk = asciiVal.slice(i, i + tokenSize);
        token.push(chunk.join('-'));
    }

    console.log(`Input string: ${input}`);

    return token;
}

function deTokenizor(tokens) {
  return tokens
    .map(token => token
      .split('-')
      .map(num => String.fromCharCode(Number(num)))
      .join('')
    )
    .join('');
}


const output1 = tokenizor('Hii my name is Abhishek');
const output2 = deTokenizor(output1);
console.log(output1);
// Input string: Hii my name is Abhishek
// [
//   '72-105-105',
//   '32-109-121',
//   '32-110-97',
//   '109-101-32',
//   '105-115-32',
//   '65-98-104',
//   '105-115-104',
//   '101-107'
// ]

console.log(output2);
// Hii my name is Abhishek


