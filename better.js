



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

const output = tokenizor('Hello, this is made by Abhishek!!!');
console.log(output);
