import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "../Counter";

describe("Counter", () => {
  const renderComponent = () => {
    render(<Counter />);
    const textArea = screen.getByTestId("textArea");
    const clearBtn = screen.getByTestId("clearBtn");
    const charLength = screen.getByTestId("charLength");
    const wordLength = screen.getByTestId("wordLength");
    return { textArea, clearBtn, charLength, wordLength };
  };

  it("shows initial state with zero counts and disabled clear button", () => {
    const { clearBtn, charLength, wordLength } = renderComponent();

    expect(charLength).toHaveTextContent("Characters: 0");
    expect(wordLength).toHaveTextContent("Words: 0");
    expect(clearBtn).toBeDisabled();
  });

  it("updates character and word counts when text is entered", () => {
    const { textArea, clearBtn, charLength, wordLength } = renderComponent();

    fireEvent.change(textArea, { target: { value: "Hello world" } });

    expect(charLength).toHaveTextContent("Characters: 11");
    expect(wordLength).toHaveTextContent("Words: 2");
    expect(clearBtn).toBeEnabled();
  });

  it("trims whitespace when counting words and resets when input is cleared", () => {
    const { textArea, clearBtn, charLength, wordLength } = renderComponent();

    fireEvent.change(textArea, { target: { value: "  Multiple   spaces here  " } });

    expect(charLength).toHaveTextContent("Characters: 26");
    expect(wordLength).toHaveTextContent("Words: 3");
    expect(clearBtn).toBeEnabled();

    fireEvent.change(textArea, { target: { value: "" } });

    expect(charLength).toHaveTextContent("Characters: 0");
    expect(wordLength).toHaveTextContent("Words: 0");
    expect(clearBtn).toBeDisabled();
  });
});
