import { Answer } from "./answer.js";
import { Weight } from "./weight.js";
class Exam {
    weight;
    answer;
    exams = [];
    constructor(weight, answer) {
        this.weight = weight;
        this.answer = answer;
    }
    addExam(exam) {
        this.exams.push(exam);
    }
    score() {
        const scores = {};
        for (const aluno of this.exams) {
            let nota = 0;
            for (const q in this.answer.answer) {
                if (aluno.answer[q] === this.answer.answer[q]) {
                    nota += this.weight.weights[q];
                }
            }
            scores[aluno.person] = nota;
        }
        return scores;
    }
}
export { Exam };
//# sourceMappingURL=exam.js.map