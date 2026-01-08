export default class Team {
    constructor() {
        this.members = [];
    }

    add(character) {
        this.members.push(character);
    }

    addAll(...characters) {
        this.members.push(...characters);
    }

    // Реализация классического итератора (Task 1)
    [Symbol.iterator]() {
        let current = 0;
        const { members } = this;
        const last = members.length;

        return {
            next() {
                if (current < last) {
                    return {
                        done: false,
                        // eslint-disable-next-line no-plusplus
                        value: members[current++],
                    };
                }

                return {
                    done: true,
                };
            },
        };
    }
}