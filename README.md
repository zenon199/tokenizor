# Custom Tokenizer in JavaScript
This repo demonstrates two different approaches to tokenizing text into ASCII (or Unicode) code values for use in a custom LLM pipeline or text-processing system.

## Approach 1 — Fixed-Size ASCII Chunking
- Groups the numeric values into fixed-size chunks (default: 3).
- Joins values in each chunk with a dash (`-`) to form a token string.

## Approach 2 — Word-Based Tokenization with Separators
- Iterates character-by-character and converts each to its ASCII value.
- Splits tokens on spaces and common punctuation (`. , ! ? ; :`).
- Ignores separators (does not include them as tokens).
