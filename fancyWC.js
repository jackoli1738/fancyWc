let fs = require('fs');
let filename = process.argv[2];
if(!filename){
  console.log('Please enter a file name');
  process.exit();
}
let data = fs.readFileSync(filename, 'utf-8');
let lines = data.split('\n');
let words = data.split(' ');
let chars = data.length;

console.log(`File Name: ${filename}`); 
console.log(`Number of Lines: ${lineCount}`);
console.log(`Number of Words: ${wordCount}`);
console.log(`Number of Characters: ${charCount}`);
console.log('');
console.log('File content');
console.log(data)