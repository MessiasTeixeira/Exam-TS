declare class Weight {
    private _weights;
    constructor(weights: Record<string, number>);
    get weights(): Record<string, number>;
    addWeight(key: string, weight: number): void;
}
export { Weight };
//# sourceMappingURL=weight.d.ts.map