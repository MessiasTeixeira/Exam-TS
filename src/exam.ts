import { Answer } from "./answer.js";
import { Weight } from "./weight.js";

class Exam {

    private _weight: Weight;
    private _answer: Answer;
    private _exams : Answer[] = [];

    constructor(weight: Weight, answer: Answer) {
        this._weight = weight;  
        this._answer = answer;
    }
    

    addExam (exam: Answer) : void{
        this._exams.push(exam);
    }

    score () : Record<string, number> {
        const scores: Record<string, number> = {};
        for (const exam of this._exams) {
            let nota = 0;
            for (const q in this._answer.values) {
                if (exam.values[q] === this._answer.values[q]) {
                    const value = this._weight.weights[q];
    
                    if (value !== undefined) {
                        nota += value;
                    }
                }
            }
            scores[exam.person] = nota;
        }
        return scores;
    }  
}

export { Exam };