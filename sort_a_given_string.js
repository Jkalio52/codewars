function order(words) {
  // Split the input string into an array of individual words using spaces as delimiters
  let wordsArray = words.split(' ');
  
  // Extract all single digits (1-9) from the string into an array in the order they appear
  let numArray = words.match(/[1-9]/g);
  
  // Initialize an empty array to store the sorted words
  let newArray = [];

  // Guard clause: if the input string is empty, return it immediately
  if (words.length == 0) {
    return words;
  }
  
  // Loop from 1 up to the total count of numbers found
  for (let i = 1; i <= numArray.length; i++) {
    // Find the index position of the current target number (converted to a string)
    let num = numArray.indexOf(i.toString());
    
    // Grab the word at that matching index and push it to the sorted array
    newArray.push(wordsArray[num]);
  }

  // Combine the sorted words back into a single space-separated string
  return newArray.join(' ');
}










/**
The refactor, cleaner - using .split(), .sort(), and .join() together.
*/
function order(words) {
  // Return immediately if the input is empty or whitespace-only
  if (!words.trim()) return '';

  return words
    .split(' ')
    // Sort words by extracting the single digit inside each word and subtracting them
    .sort((a, b) => a.match(/\d/) - b.match(/\d/))
    .join(' ');
}

