class Weight {
    private _weights: Record<string, number>;

    constructor(weights: Record<string, number>) {
        this._weights = weights;
    }

    get weights(): Record<string, number> {
        return this._weights;
    }
}

export { Weight };