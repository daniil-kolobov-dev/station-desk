import {registerReads} from '../js/site-data.js';
import {registerObservation} from './write-window.js';
export function registerActions(actions){registerReads(actions,true);registerObservation(actions);}
