"use strict";

function showObject(obj) {
  let string = `{\n`;
  
  for(let key in obj) {
    string += `\t${key}: ${obj[key]}\n`;     
  }
  
  string += `}`;
  
  return string;
  
}
// перевірити ввід користувача prompt на число (AI Gemini порада)
// const isValid = userInput !== null && userInput.trim() !== "" && !isNaN(userInput);

let numbersOfFilms = null;

do {
  numbersOfFilms = prompt("How many movies have you watched", "");
} while (numbersOfFilms === null || 
        numbersOfFilms.trim() === "" ||
        isNaN(numbersOfFilms));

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
    lastMovieRate == '' ||
    lastMovie.length > 50 ||
    isNaN(lastMovieRate)) {
      alert("Wrong input data. Try again");
      i--;
      continue;
    }
  
  personalMovieDB.movies[lastMovie] = lastMovieRate
}


if(personalMovieDB.count < 10) {
  alert("Not a lot movies have been watched");
} else if(personalMovieDB.count >= 10 && personalMovieDB.count <= 30) {
  alert("You are a classic movie watcher")
} else {
  alert("You are a movie fan");
}