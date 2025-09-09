export class SportUA {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(
        tournament: string,
        champion: string,
        score: string,
        matchDurationHours: string,
        matchDurationMinutes: string
    ) {
        console.log(
            `[${this.name}] Новий чемпіон: ${champion} виграє ${tournament} з рахунком ${score} за ${matchDurationHours} год. ${matchDurationMinutes} хв!`
        );
    }
}

export class SportsChannel {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(
        tournament: string,
        champion: string,
        score: string,
        matchDurationHours: string,
        matchDurationMinutes: string
    ) {
        console.log(
            `[${this.name}] Just in: ${champion} clinches the title at the ${tournament}, defeating the opponent with a scoreline of ${score} in a thrilling match lasting ${matchDurationHours} hours and ${matchDurationMinutes} minutes!`
        );
    }
}

export class ATP {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    update(
        tournament: string,
        champion: string,
        score: string,
        matchDurationHours: string,
        matchDurationMinutes: string
    ) {
        console.log(
            `[${this.name}] Official Update: ${champion} has emerged victorious at the ${tournament}, securing the title with a final score of ${score}. The match lasted ${matchDurationHours} hours and ${matchDurationMinutes} minutes. Congratulations to the new champion from the ATP!`
        );
    }
}

export type SportsObserver = SportUA | SportsChannel | ATP;
