type Weight = Record<string, number>;
type Answer = {
    person: string;
    discipline: string;
    values: Record<string, string>;
};
declare class Exam {
    private weight;
    private answer;
    private exams;
    constructor(weight: Weight, answer: Answer);
    addExam(exam: Answer): void;
    score(): number;
}
export { Exam };
//# sourceMappingURL=index.d.ts.map