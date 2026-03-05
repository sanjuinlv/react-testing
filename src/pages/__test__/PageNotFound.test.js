import { render } from "@testing-library/react";
import { PageNotFound } from "../PageNotFound";

jest.mock(
    "react-router-dom",
    () => {
        const React = require("react");
        return {
            Link: ({ children, to }) =>
                React.createElement("a", { href: to }, children),
        };
    },
    { virtual: true }
);

// const { PageNotFound } = require("../PageNotFound");

describe("PageNotFound Component", () => {
    test("renders Page Not Found message", () => {
        const { getByTestId } = render(<PageNotFound />);
        const pnfText = getByTestId("pnfText");
        expect(pnfText).toHaveTextContent("Oops - Page Not Found!");
    });

    test("renders Go Back To Word Counter button", () => {
        const { getByTestId } = render(<PageNotFound />);
        const homeBtn = getByTestId("homeBtn");
        expect(homeBtn).toBeInTheDocument();
        expect(homeBtn).toHaveTextContent("Go Back To Word Counter");
    });

    test("renders image with correct src", () => {
        const { container } = render(<PageNotFound />);
        const img = container.querySelector("img");
        expect(img).toBeInTheDocument();
        expect(img.src).toContain("page-not-found.jpg");
    });
});
