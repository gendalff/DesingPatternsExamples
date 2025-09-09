import { TennisNews } from './Observer';
import { SportUA, ATP, SportsChannel } from './observers';

const tennisNews = new TennisNews();

const sportua = new SportUA('SportUA');
const eurosport = new SportsChannel('Eurosport');
const espn = new SportsChannel('ESPN');
const atp = new ATP('ATP');

tennisNews.subscribe(sportua);
tennisNews.subscribe(eurosport);
tennisNews.subscribe(espn);

tennisNews.update({
    tournament: 'Roland Garros',
    champion: 'Rafael Nadal',
    score: '6-4; 6-3; 5-7; 6-1',
    matchDurationHours: '03',
    matchDurationMinutes: '15',
});

tennisNews.unsubscribe(eurosport);

tennisNews.update({
    tournament: 'Wimbledon',
    champion: 'Roger Federer',
    score: '7-6; 1-6; 6-3; 6-4',
    matchDurationHours: '02',
    matchDurationMinutes: '48',
});

tennisNews.subscribe(atp);

tennisNews.update({
    tournament: 'US Open',
    champion: 'Andy Murray',
    score: '6-2; 6-3; 6-4',
    matchDurationHours: '01',
    matchDurationMinutes: '55',
});
