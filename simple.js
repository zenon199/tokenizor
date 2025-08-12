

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


const output = tokenizor('Hii my name is Abhishek');
console.log(output);
