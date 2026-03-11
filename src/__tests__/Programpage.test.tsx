import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import ProgramPage from "@/app/program/page";

jest.mock("next/link", () => ({ children }: any) => children);

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve(
        Array.from({ length: 9 }, (_, i) => ({
          id: i + 1,
          title: "Design Thinking",
          description: "Test description",
          trainees: 20,
          duration: "4 months",
          cohorts: 10,
        }))
      ),
  })
) as jest.Mock;

describe("ProgramPage", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  test("renders search input and create program button", () => {
    render(<ProgramPage />);
    expect(screen.getByPlaceholderText("Search")).toBeInTheDocument();
    expect(screen.getByText("Create program")).toBeInTheDocument();
  });

  test("renders 9 program cards with correct titles", async () => {
    render(<ProgramPage />);
    const titles = await screen.findAllByText("Design Thinking");
    expect(titles.length).toBe(9);
  });

  test("renders 9 program cards with correct description", async () => {
    render(<ProgramPage />);
    const descriptions = await screen.findAllByText("Test description");
    expect(descriptions.length).toBe(9);
  });

  test("renders 9 program cards with trainees, duration, and cohorts info", async () => {
    render(<ProgramPage />);
    const trainees = await screen.findAllByText("20 trainees");
    const durations = await screen.findAllByText("4 months");
    const cohorts = await screen.findAllByText("10 cohorts");

    expect(trainees.length).toBe(9);
    expect(durations.length).toBe(9);
    expect(cohorts.length).toBe(9);
  });

  test("fetch is called and returns programs", async () => {
    render(<ProgramPage />);
    await screen.findAllByText("Design Thinking");

    expect(fetch).toHaveBeenCalledWith("/api/programs");
  });

  test("program wrapper div exists", async () => {
    render(<ProgramPage />);
    const programDivs = await screen.findAllByText("Design Thinking");
    expect(programDivs[0]).toBeInTheDocument();
  });
});