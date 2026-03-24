class Weight {
    _weights;
    constructor(weights) {
        this._weights = weights;
    }
    get weights() {
        return this._weights;
    }
    addWeight(key, weight) {
        this._weights[key] = weight;
    }
}
export { Weight };
//# sourceMappingURL=weight.js.map