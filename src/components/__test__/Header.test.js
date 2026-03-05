import { render, screen } from '@testing-library/react';
import { Header } from '../Header';

describe('Header Component', () => {
    it('should render heading with correct text', () => {
        render(<Header heading="Test Heading" subHeading="Test Sub" />);
        const headingElement = screen.getByTestId('heading');
        expect(headingElement).toBeInTheDocument();
        expect(headingElement).toHaveTextContent('Test Heading');
    });

    it('should render subHeading with correct text', () => {
        render(<Header heading="Test Heading" subHeading="Test Sub" />);
        const subHeadingElement = screen.getByTestId('subHeading');
        expect(subHeadingElement).toBeInTheDocument();
        expect(subHeadingElement).toHaveTextContent('Test Sub');
    });

    it('should render section with header class', () => {
        const { container } = render(<Header heading="Title" subHeading="Subtitle" />);
        const section = container.querySelector('section.header');
        expect(section).toBeInTheDocument();
    });

    it('should render h1 and p elements', () => {
        const { container } = render(<Header heading="Title" subHeading="Subtitle" />);
        expect(container.querySelector('h1')).toBeInTheDocument();
        expect(container.querySelector('p')).toBeInTheDocument();
    });

    it('should handle empty strings', () => {
        render(<Header heading="" subHeading="" />);
        expect(screen.getByTestId('heading')).toHaveTextContent('');
        expect(screen.getByTestId('subHeading')).toHaveTextContent('');
    });
});