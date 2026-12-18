// @vitest-environment jsdom

import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

test("displays Omar Archer's name", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: "Omar Archer",
      level: 1,
    })
  ).toBeInTheDocument();
});

test("displays the Technical Skills section", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: "Technical Skills",
    })
  ).toBeInTheDocument();
});

test("displays the Student Task Manager project", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: "Student Task Manager",
    })
  ).toBeInTheDocument();
});