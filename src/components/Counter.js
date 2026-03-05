import { useRef, useState } from "react";

export function Counter() {
  const [inputText, setInputText] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  
  const textRef = useRef();

  const handleCount = () => {
    const value = textRef.current.value;
    setCharCount(value.length);
    setWordCount(value.trim() === "" ? 0 : value.trim().split(/\s+/).length);
  };

//we should not use useEffect for real time data update  
//   useEffect(() => {
//     setCharCount(inputText.length);
//     setWordCount(inputText.trim() === "" ? 0 : inputText.trim().split(/\s+/).length);
//   }, [inputText]);

  return (
    <section className="counter">
      {/** Input */}
      <textarea
        placeholder="Type or paste your text"
        data-testid="textArea"
        ref={textRef}
        onChange={() => handleCount()}
      />      
      {/** Clear button */}
      <button data-testid="clearBtn" disabled={charCount ? false : true} onClick={() => setInputText("")}>
        Clear
      </button>
      {/** Character and word counter button */}
      <p className="result">
        <span data-testid="charLength">Characters: {charCount}</span>
        <span data-testid="wordLength">Words: {wordCount}</span>
      </p>
    </section>
  );
}
