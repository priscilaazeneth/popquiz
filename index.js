let score = 0;

// Question 1
let answer1 = prompt("What color is the sky? A) Blue  B) Green");
if (answer1 === "A") {
    score++;
}

// Question 2
let answer2 = prompt("What is 2 + 2? A) 3  B) 4");
if (answer2 === "B") {
    score++;
}

// Question 3
let answer3 = prompt("What planet do we live on? A) Mars  B) Earth");
if (answer3 === "B") {
    score++;
}

if (score === 0) {
    alert("You got 0 questions right. You lost =(");
} else if (score === 3) {
    alert("You won! You got all questions right");
} else {
    alert("You got " + score + " out of 3 questions right. Nice try!");
}
