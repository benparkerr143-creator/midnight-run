import CARS from '../data/cars.json';
import {car} from './car.js';
import {addHeroParts} from './hero.js';
export {CARS};
export const models=CARS.map(a=>{const c=car(a[1],a[2],a[3],a[4]);c.scale.set(a[7],a[8],a[9]);return c});
models.forEach(addHeroParts);
export const me={c:models[0],lat:-2};
export const traffic=[...Array(4)].map((_,i)=>({c:car(i%3?0xd9a41c:0x4b8585,4),lat:i%2?6:-6,top:13,s:60+i*160}));
