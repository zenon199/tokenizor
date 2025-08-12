
function tokenizor(input) {
    const str = input.trim();

    let tokens = [];
    let currToken = [];

    for (c of str) {
        const asciiVal = c.charCodeAt(0);
        
        if (/[\.,!?;""]/.test(c)) {
            if (currToken.length) {
                tokens.push([...currToken]);
                currToken = [];
            }
            continue;
        }

        currToken.push(asciiVal);
    }

    if (currToken.length) {
        tokens.push([...currToken]);
    }

    console.log(`Input String: ${input}`);
    return tokens;

}

function deTokenizor(tokens) {
  return tokens
    .map(chunk => String.fromCharCode(...chunk))
    .join(' ');
}

const output1 = tokenizor('Hello, this is made by Abhishek!!!');
const output2 = deTokenizor(output1);

console.log(output1);
// Input String: Hello, this is made by Abhishek!!!
// [
//   [ 72, 101, 108, 108, 111 ],
//   [
//      32, 116, 104, 105, 115,  32, 105,
//     115,  32, 109,  97, 100, 101,  32,
//      98, 121,  32,  65,  98, 104, 105,
//     115, 104, 101, 107
//   ]
// ]

console.log(output2);
// Hello  this is made by Abhishek
