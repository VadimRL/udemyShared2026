"use strict";

function showObject(obj) {
  let string = `{\n`;
  
  for(let key in obj) {
    string += `\t${key}: ${obj[key]}\n`;     
  }
  
  string += `}`;
  
  return string;
  
}

const numbersOfFilms = prompt("How many movies have you watched", "");
const personalMovieDB = {
  count: numbersOfFilms,
  movies: {},
  actors: {},
  genres: [],
  private: false
};

for(let i = 0; i < 2; i++) {
  const lastMovie = prompt("One of the last movies watched", "");
  const lastMovieRate = prompt("How much do you rate it?", "");
  
  if(lastMovie == null || 
     lastMovieRate == null ||
     lastMovie == '' ||
     lastMovieRate == '') {
       alert("Wrong input data. Try again");
       i--;
       continue;
     }
  
  personalMovieDB.movies[lastMovie] = lastMovieRate
}

console.log(personalMovieDB.movies);
