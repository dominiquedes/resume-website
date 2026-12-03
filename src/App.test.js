import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("introduces Dominique Desert", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: /dominique desert/i })
  ).toBeInTheDocument();
  expect(screen.getAllByText(/\$11\.30/).length).toBeGreaterThan(0);
});

test("links the internship tracker to the live app", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: /live app/i })).toHaveAttribute(
    "href",
    "https://appliedsheets.vercel.app/"
  );
});

test("seeds another firestore document in the package preview", async () => {
  render(<App />);
  expect(screen.getByText("3 documents")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: /more documents/i }));
  expect(screen.getByText(/4 documents/)).toBeInTheDocument();
  expect(screen.getByText("doc 3")).toBeInTheDocument();
});
