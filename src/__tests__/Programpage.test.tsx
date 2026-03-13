// Mock IntersectionObserver for tests
beforeAll(() => {
  global.IntersectionObserver = class {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ProgramPage from "../components/program/page";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

jest.mock("../store/programsApi", () => ({
  useGetProgramsQuery: jest.fn(),
}));
import { useGetProgramsQuery } from "../store/programsApi";

const store = configureStore({
  reducer: { dummy: (state = {}) => state },
});

const renderWithProvider = (ui: React.ReactElement) =>
  render(<Provider store={store}>{ui}</Provider>);

const mockPrograms = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  myId: `program-${i + 1}`,
  title: `Program ${i + 1}`,
  description: `Description for program ${i + 1}`,
  trainees: i + 5,
  duration: `${i + 1} months`,
  cohorts: i + 1,
}));

describe("ProgramPage", () => {
  beforeEach(() => {
    (useGetProgramsQuery as jest.Mock).mockReturnValue({
      data: mockPrograms,
      isLoading: false,
      isError: false,
    });
  });

  test("shows loading state", () => {
    (useGetProgramsQuery as jest.Mock).mockReturnValue({
      data: [],
      isLoading: true,
      isError: false,
    });

    renderWithProvider(<ProgramPage />);
    expect(screen.getByTestId("loading-text")).toBeInTheDocument();
  });

  test("shows error state", () => {
    (useGetProgramsQuery as jest.Mock).mockReturnValue({
      data: [],
      isLoading: false,
      isError: true,
    });

    renderWithProvider(<ProgramPage />);
    expect(screen.getByTestId("error-text")).toBeInTheDocument();
  });

  test("filters programs using search input", () => {
    renderWithProvider(<ProgramPage />);

    const searchInput = screen.getByTestId("program-search-input");

    fireEvent.change(searchInput, { target: { value: "Program 5" } });

    expect(screen.getByTestId("program-title-program-5")).toBeInTheDocument();

    mockPrograms.forEach((program) => {
      if (program.myId !== "program-5") {
        expect(screen.queryByTestId(`program-title-${program.myId}`)).toBeNull();
      }
    });
  });

  test("shows 'No programs found' when search has no match", () => {
    renderWithProvider(<ProgramPage />);

    const searchInput = screen.getByTestId("program-search-input");

    fireEvent.change(searchInput, { target: { value: "NonExistentProgram" } });

    expect(screen.getByTestId("no-programs-text")).toBeInTheDocument();
  });

  
    test("displays program cards from API data", () => {
      renderWithProvider(<ProgramPage />);

      const visiblePrograms = mockPrograms.slice(0, 9);

      visiblePrograms.forEach((program) => {
        expect(
          screen.getByTestId(`program-title-${program.myId}`)
        ).toBeInTheDocument();
      });
    });

 
    test("renders correct number of program cards", () => {
      renderWithProvider(<ProgramPage />);

      const cards = screen.getAllByTestId(/program-title-/);

      expect(cards.length).toBeLessThanOrEqual(mockPrograms.length);
    });
});