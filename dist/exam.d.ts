import { Answer } from "./answer.js";
import { Weight } from "./weight.js";
declare class Exam {
    private weight;
    private answer;
    private exams;
    constructor(weight: Weight, answer: Answer);
    addExam(exam: Answer): void;
    score(): Record<string, number>;
}
export { Exam };
//# sourceMappingURL=exam.d.ts.map