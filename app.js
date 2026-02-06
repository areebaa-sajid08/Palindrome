function palindrom() {
    var word = document.getElementById("word").value;
    var result = ""

    for (var i = word.length - 1; i >= 0; i--) {

        result += word[i]
    }
    if (word == result) {
        document.getElementById("results").innerHTML = word + " is A Palindrome word"
        console.log("Its A Palindrome word");

    } else {
        document.getElementById("results").innerHTML = word + " is not A Palindrome word"
        console.log("Its not A Palindrome word");
    }
  
   document.getElementById("word").value = ""
}