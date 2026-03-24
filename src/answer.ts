class Answer {
    private _person: string;
    private _values: Record<string, string>;

    constructor(person: string, values: Record<string, string>) {
        this._person = person;
        this._values = values;
    }

    get person(): string {
        return this._person;
    }

    get values(): Record<string, string> {
        return this._values;
    }
}

export { Answer };