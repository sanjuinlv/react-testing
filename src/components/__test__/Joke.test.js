import { render, screen, waitFor } from "@testing-library/react";
import { Jokes } from "../Jokes";

describe("Jokes Component", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("renders joke section", async () => {
        global.fetch = jest.fn(() =>
            Promise.resolve({
                json: () => Promise.resolve({ value: "Chuck Norris joke" }),
            })
        );

        render(<Jokes />);
        const headline = screen.getByTestId("jokeHeadline");
        await waitFor(() => {
            expect(headline).toHaveTextContent("Chuck Norris joke");
        });
        expect(headline.closest("section")).toHaveClass("joke");
    });

    test("fetches and displays joke on mount", async () => {
        const mockJoke = "Chuck Norris can divide by zero.";
        global.fetch = jest.fn(() =>
            Promise.resolve({
                json: () => Promise.resolve({ value: mockJoke }),
            })
        );

        render(<Jokes />);

        await waitFor(() => {
            expect(screen.getByTestId("jokeHeadline")).toHaveTextContent(mockJoke);
        });
    });

    test("calls Chuck Norris API with correct URL", async () => {
        global.fetch = jest.fn(() =>
            Promise.resolve({
                json: () => Promise.resolve({ value: "Test joke" }),
            })
        );

        render(<Jokes />);

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith(
                "https://api.chucknorris.io/jokes/random"
            );
        });
    });

    test("handles API errors gracefully", async () => {
        const apiError = new Error("API Error");
        const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        global.fetch = jest.fn(() => Promise.reject(apiError));

        try {
            render(<Jokes />);

            await waitFor(() => {
                expect(global.fetch).toHaveBeenCalledWith(
                    "https://api.chucknorris.io/jokes/random"
                );
            });

            await waitFor(() => {
                expect(screen.getByTestId("jokeHeadline")).toHaveTextContent("");
            });
        } finally {
            errorSpy.mockRestore();
        }
    });
});
