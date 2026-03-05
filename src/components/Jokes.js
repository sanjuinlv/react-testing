import { useState, useEffect } from "react";

export function Jokes() {
  const [joke, setJoke] = useState("");

  useEffect(() => {
    fetch("https://api.chucknorris.io/jokes/random")
      .then((res) => res.json())
      .then((data) => setJoke(data.value))
      .catch((error) => {
        console.error(error);
        setJoke("");
      });
  }, []);

  return(
    <section className="joke">
       <p data-testid="jokeHeadline">{joke}</p>
    </section>
  ) 
}
