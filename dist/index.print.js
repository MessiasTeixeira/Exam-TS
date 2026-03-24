import { Exam } from "./exam.js";
import { Answer } from "./answer.js";
import { Weight } from "./weight.js";
const weight = new Weight({
    q1: 2,
    q2: 2,
    q3: 2,
    q4: 2,
    q5: 2
});
const answer = new Answer('Professor', {
    q1: 'a',
    q2: 'b',
    q3: 'c',
    q4: 'd',
    q5: 'e'
});
const exam = new Exam(weight, answer);
exam.addExam(new Answer('João', {
    q1: 'a',
    q2: 'b',
    q3: 'a',
    q4: 'd',
    q5: 'e'
}));
exam.addExam(new Answer('Maria', {
    q1: 'a',
    q2: 'b',
    q3: 'c',
    q4: 'd',
    q5: 'e'
}));
console.log(exam.score());
//# sourceMappingURL=index.print.js.map