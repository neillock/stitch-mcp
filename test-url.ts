const url = 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvbnZGbmVjBJ7Eh1hcHBFy29tcGFuaW9uVlZybXZFYXRLZF9maWxwWlcxcGFuCiVv dG1sX2U4NzM3WzI2MzI2MzRjYmMzYjNmNmOWRmMmMTIxZGRlMmMzZGRkYmFmOGk2K6AMYAZIB IwoKcHJvamVjdF9pZnlQZklVQhMxNDQyNDQyNTNjI20TkyMzMTY5NjI2OTkyJml2OTky&filename=&opi=96797242';
console.log('Original:', url);
console.log('Normalized:', new URL(url).toString());
console.log('Hostname:', new URL(url).hostname);
