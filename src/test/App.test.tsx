import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "../App";
import { projects } from "../data/projects";
import { LangProvider } from "../i18n";

function renderSite() {
  localStorage.setItem("portfolio-lang", "pt");
  return render(
    <LangProvider>
      <App />
    </LangProvider>,
  );
}

function projectNames() {
  const section = document.getElementById("projetos")!;
  return within(section)
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
}

describe("site", () => {
  it("mostra todos os projetos com o link de código certo", () => {
    renderSite();
    expect(projectNames()).toHaveLength(projects.length);
    const section = document.getElementById("projetos")!;
    const links = within(section).getAllByRole("link", { name: "Código" });
    const expected = projects.filter((project) => project.codeUrl).map((project) => project.codeUrl);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(expected);
  });

  it("clicar numa bolha filtra os projetos, e clicar de novo a desmarca", () => {
    renderSite();
    const bubble = screen.getByRole("button", { name: /^C#:/ });

    fireEvent.click(bubble);
    expect(bubble.getAttribute("aria-pressed")).toBe("true");
    const csharp = projects.filter((project) => project.categories.includes("csharp")).map((project) => project.name);
    expect(projectNames()).toEqual(csharp);

    fireEvent.click(bubble);
    expect(bubble.getAttribute("aria-pressed")).toBe("false");
  });

  it("a bolha Web mostra projeto (não fica vazia)", () => {
    renderSite();
    fireEvent.click(screen.getByRole("button", { name: /^Web:/ }));
    expect(projectNames().length).toBeGreaterThan(0);
  });

  it("troca para inglês e volta, guardando a escolha", () => {
    renderSite();
    fireEvent.click(screen.getByRole("button", { name: "Ver o site em inglês" }));
    expect(screen.getByRole("heading", { level: 2, name: "Projects" })).toBeTruthy();
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("portfolio-lang")).toBe("en");

    fireEvent.click(screen.getByRole("button", { name: "Ver o site em português" }));
    expect(screen.getByRole("heading", { level: 2, name: "Projetos" })).toBeTruthy();
  });
});
