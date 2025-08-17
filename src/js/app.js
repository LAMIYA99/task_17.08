
//salammm

function countWords(str) {
    let say = 0;
    let soz = false;
  
    for (let i = 0; i < str.length; i++) {
      if (str[i] !== " " && !soz) {
        say++;
        soz = true;
      } else if (str[i] === " ") {
        soz = false;
      }
    }
    return say;
  }
  
  console.log(countWords("Salam pf-592")); 
  console.log(countWords("Salammmm")); 
  


//

function calc(n) {
    let cavab = 1;
    for (let i = 1; i <= n; i++) {
        cavab *= i;
    }
    return cavab;
}

console.log(calc(5));


//


function anagrams(str1, str2) {
    let s1 = str1.toLowerCase().split("").sort().join("");
    let s2 = str2.toLowerCase().split("").sort().join("");
    return s1 === s2;
}

console.log(anagrams("book", "monkey"));
console.log(anagrams("salam", "saol"));


//


function remove(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (!newArr.includes(arr[i])) {
            newArr.push(arr[i]);
        }
    }
    return newArr;
}

console.log(remove([1, 2, 2, 3, 4, 4, 5]));


