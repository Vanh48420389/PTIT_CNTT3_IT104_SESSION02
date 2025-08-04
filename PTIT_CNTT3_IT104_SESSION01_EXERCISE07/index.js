import { formatDate } from './formatData.js';
const currentTime=new Date().toISOString();
console.log(formatDate(currentTime));
