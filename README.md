Name: Bijaya
Class: IT 207

Section 1 — Command Description
My chosen commands are cat and wc. The cat command is used to display the file contents, and the wc command is used to count things like lines, words, and characters.

My fancy command idea is to create a tool called fancyWc that combines both commands into one, so instead of running cat and then wc separately, you get both in one output.

My tool, when ran with a file name, first prints a short header with the line count, word count, and character count of the file. Right after that it prints the full contents of the file. So you get a quick summary and the file itself.

To run it, use these commands in the terminal:
node fancyWc.js <filename> ( e.g. node fancyWc.js text.txt)
If a filename is not typed, it prints a message telling you how to use it.
 
Section 2 — AI‑Assisted Programming
What did I ask AI?
I asked AI to clarify to me the meaning of the commands "cat" and "wc", how process.argv works, and to assist me in creating test cases for my tool.
 
How did AI assist me?
AI clarified the meaning of the commands and provided me some ideas for the test cases to use with my tool in the form of suggestions such as running the tool without arguments or on an empty file. It also explained the reason for seeing 1 line instead of 0 in the results of my empty file test.
 
What did I do on my own?
I selected the two commands, named my tool "fancyWc", wrote all the code, and came up with the format of the output on my own. I also introduced the check for the lack of file name as I realized that otherwise the tool fails.
 
What did AI get wrong or miss?
AI did not explain immediately why the tool crashes when I forget to type the file name, and I have to work it out myself and confirm that I have to check process.argv[2] to see that it is empty before trying to read the file. AI did not warn me that the tool might crash when the file itself does not exist either and I had to discover it.
 
Files: 
fancyWc.js - script
text.txt, text1.txt, text2.txt - test files
