import type { SportsObserver } from './observers';

interface NewsData {
    tournament: string;
    champion: string;
    score: string;
    matchDurationHours: string;
    matchDurationMinutes: string;
}

export class TennisNews {
    private observers: SportsObserver[] = [];
    private tournament: string = 'Australian Open';
    private champion: string = 'Novak Djokovic';
    private score: string = '6-3; 6-4; 7-6';
    private matchDurationHours: string = '02';
    private matchDurationMinutes: string = '32';

    update(newsData: NewsData) {
        const {
            tournament,
            champion,
            score,
            matchDurationHours,
            matchDurationMinutes,
        } = newsData;

        this.tournament = tournament;
        this.champion = champion;
        this.score = score;
        this.matchDurationHours = matchDurationHours;
        this.matchDurationMinutes = matchDurationMinutes;
        this.notifyObservers();
    }

    subscribe(observer: SportsObserver) {
        this.observers.push(observer);
        console.log(`${observer.name} subscribed.`);
    }

    unsubscribe(observer: SportsObserver) {
        this.observers = this.observers.filter((obs) => obs !== observer);
        console.log(`${observer.name} unsubscribed.`);
    }

    notifyObservers() {
        for (const observer of this.observers) {
            observer.update(
                this.tournament,
                this.champion,
                this.score,
                this.matchDurationHours,
                this.matchDurationMinutes
            );
        }
    }
}
