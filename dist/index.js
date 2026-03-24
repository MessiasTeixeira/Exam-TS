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
        let score = 0;
        for (const exam of this.exams) {
            for (const key in this.weight) {
                if (exam.values[key] === this.answer.values[key]) {
                    score += this.weight[key];
                }
            }
        }
        return score;
    }
}
export { Exam };
//# sourceMappingURL=index.js.map