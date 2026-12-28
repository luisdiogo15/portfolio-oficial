import assert from "node:assert/strict";
import { test } from "node:test";
import { academic, featured, localiseProject } from "../app/data/siteContent.ts";
import { tr } from "../app/data/language.ts";

const projects = [...featured, ...academic];

test("cada projeto mantém a mesma identidade nos dois idiomas", () => {
  assert.equal(new Set(projects.map(p => p.visual)).size, projects.length);
  for (const project of projects) {
    const english = localiseProject(project, "en");
    assert.equal(english.visual, project.visual);
    assert.equal(english.url, project.url);
    assert.equal(english.stack.length, project.stack.length);
    for (const field of ["title", "subtitle", "description", "status", "details"]) {
      assert.ok(english[field]?.trim(), `${project.visual}: ${field}`);
    }
  }
});

test("os projetos privados não apresentam links para código-fonte", () => {
  for (const project of projects) {
    if (project.status.includes("privado") || project.status.includes("colaborativo")) {
      assert.equal(project.url, undefined, project.visual);
    }
    if (project.url) {
      assert.equal(new URL(project.url).hostname, "github.com");
    }
  }
});

test("a seleção de idioma devolve a tradução respetiva", () => {
  assert.equal(tr("pt", "Projetos", "Projects"), "Projetos");
  assert.equal(tr("en", "Projetos", "Projects"), "Projects");
});
