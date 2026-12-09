const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

const html = fs.readFileSync(new URL("../index.html", `file://${__filename}`), "utf8");

function readObjectLiteral(source, name) {
  const marker = `const ${name} =`;
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, `${name} declaration exists`);
  const start = source.indexOf("{", markerIndex);
  let depth = 0;
  let quote = null;
  let escaped = false;
  let end = -1;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }

    if (character === '"' || character === "'" || character === "`") {
      quote = character;
      continue;
    }
    if (character === "{") depth += 1;
    else if (character === "}" && --depth === 0) {
      end = index + 1;
      break;
    }
  }

  assert.notEqual(end, -1, `${name} object is closed`);
  return vm.runInNewContext(`(${source.slice(start, end)})`);
}

const exercises = readObjectLiteral(html, "exercises");
const uaslpExercises = exercises["Exámenes UASLP"];
const allExerciseIds = Object.values(exercises).flat().map((exercise) => exercise.id);
const diagramMapStart = html.indexOf("const diagramMap = {");
const diagramMapEnd = html.indexOf("\n};", diagramMapStart);
const diagramMapSource = html.slice(diagramMapStart, diagramMapEnd);

test("UASLP cards are complete, unique, and connected to registered diagrams", () => {
  assert.equal(uaslpExercises.length, 66, "66 legible cards are present; tit2 P5 awaits clarification");
  assert.equal(new Set(allExerciseIds).size, allExerciseIds.length, "exercise IDs are globally unique");

  const requiredFields = ["id", "title", "problem", "tips", "videos", "steps", "answer", "diagram"];
  for (const exercise of uaslpExercises) {
    for (const field of requiredFields) {
      assert.ok(field in exercise, `${exercise.id} has ${field}`);
    }
    assert.ok(exercise.steps.length > 0, `${exercise.id} has worked solution steps`);
    assert.match(
      diagramMapSource,
      new RegExp(`\\b${exercise.diagram}\\s*:`),
      `${exercise.id} diagram ${exercise.diagram} is registered`,
    );
  }
});

test("UASLP video suggestions are direct YouTube watch URLs", () => {
  for (const exercise of uaslpExercises) {
    for (const video of exercise.videos) {
      assert.match(video.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]+$/, `${exercise.id} video URL`);
    }
  }
});

test("UASLP titles use the selected category-plus-topic format", () => {
  const titlePattern = /^(Vectores|Fuerzas|Cinemática|Tiro parabólico|Energía|Energía cinética|Potencia|Trabajo y energía|Trabajo|Colisiones|Momento lineal|Movimiento circular|Dinámica|Fricción|Equilibrio|Resortes) — .+/;
  for (const exercise of uaslpExercises) {
    assert.match(exercise.title, titlePattern, `${exercise.id} title`);
    assert.doesNotMatch(exercise.title, /UASLP|Regularización|Título|Extraordinario/);
  }
});

test("meteorite recoil direction follows momentum conservation", () => {
  const meteorite = uaslpExercises.find((exercise) => exercise.id === "uaslp-reg4-p05");
  assert.ok(meteorite, "the meteorite recoil exercise exists");
  assert.match(meteorite.answer, /dirección original del meteorito/);
  assert.match(meteorite.answer, /4\.01 × 10⁻²⁰ m\/s/);

  const diagramStart = html.indexOf("function svgUaslpRecoilSketch()");
  const diagramEnd = html.indexOf("\n}", diagramStart);
  const recoilDiagram = html.slice(diagramStart, diagramEnd);
  assert.match(recoilDiagram, /x1="280" y1="112" x2="342" y2="112"/);
  assert.match(recoilDiagram, /misma dirección/);
});
