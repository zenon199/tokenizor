import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";

const enc = new Tiktoken(o200k_base)

const query = 'Hii Im Abhishek';

const token = enc.encode(query);

const Text = enc.decode([ 39, 3573, 3133, 3483, 38520, 53420 ])

console.log(Text)
console.log(token)