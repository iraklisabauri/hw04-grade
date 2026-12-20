// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";
let message;
switch (grade) {
    case "A":
        message = "შესანიშნავი შედეგია.";
        break;
    case "B":
        message = "კარგი შედეგია.";
        break;
    case "C":
        message = "სტაბილური შედეგია.";
        break;
    case "D":
        message = "დამაკმაყოფილებელი შედეგია.";
        break;
    case "E":
        message = "ზღვარზე ჩაბარებულია.";
        break;
    default:
        message = "საჭიროა გადაბარება.";
        break;                    
}
console.log(`score: ${score} | grade: ${grade} | status: ${status} | message: ${message}`);


