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
    exercise.steps.forEach((step, index) => {
      assert.equal(typeof step.body, "string", `${exercise.id} step ${index + 1} has explanatory text`);
      assert.ok(step.body.trim().length > 0, `${exercise.id} step ${index + 1} is explained`);
    });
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

test("exercise headers expand reg/tit IDs without showing the UASLP prefix", () => {
  const helper = html.match(/function formatExerciseId\(id\) \{[\s\S]*?^\}/m);
  assert.ok(helper, "formatExerciseId helper exists");
  assert.match(html, /formatExerciseId\(ex\.id\)/, "renderExercise uses the display formatter");
  const formatExerciseId = vm.runInNewContext(`(${helper[0]})`);

  assert.equal(formatExerciseId("uaslp-reg1-p01"), "Examen de Regularización 1 · Problema 1");
  assert.equal(formatExerciseId("uaslp-tit2-p05"), "Examen a Título 2 · Problema 5");
  assert.equal(formatExerciseId("uaslp-extra-p04"), "Examen extraordinario · Problema 4");
});

test("all implemented Título 2 problems warn about scan quality and P5 stays omitted", () => {
  const title2 = uaslpExercises.filter((exercise) => exercise.id.startsWith("uaslp-tit2-"));
  assert.deepEqual(
    Array.from(title2, (exercise) => exercise.id).sort(),
    [
      "uaslp-tit2-p01",
      "uaslp-tit2-p02",
      "uaslp-tit2-p03",
      "uaslp-tit2-p04",
      "uaslp-tit2-p06",
      "uaslp-tit2-p07",
    ],
  );
  for (const exercise of title2) {
    assert.match(exercise.warning, /La calidad de la imagen puede causar errores de lectura/);
  }
  assert.match(html, /const imageWarning = ex\.warning \?/);
  assert.match(html, /\$\{imageWarning\}/, "the rendered card displays the warning");
  assert.match(html, /ex\.warning/, "the exercise renderer displays the optional warning");
});

test("UASLP problems display in Extraordinario, Título, Regularización order", () => {
  const sorterMatch = html.match(/function sortUaslpExamProblems\(problems\) \{[\s\S]*?^\}/m);
  assert.ok(sorterMatch, "UASLP display sorter exists");
  assert.match(html, /sortUaslpExamProblems\(exercises\[ch\]\)/, "renderAll uses the sorter");
  const sortUaslpExamProblems = vm.runInNewContext(`(${sorterMatch[0]})`);
  const sortedIds = Array.from(sortUaslpExamProblems(uaslpExercises), (exercise) => exercise.id);

  assert.equal(sortedIds.length, 66);
  assert.deepEqual(sortedIds.slice(0, 4), [
    "uaslp-extra-p01", "uaslp-extra-p02", "uaslp-extra-p03", "uaslp-extra-p04",
  ]);
  assert.deepEqual(sortedIds.slice(4, 10), [
    "uaslp-tit2-p01", "uaslp-tit2-p02", "uaslp-tit2-p03",
    "uaslp-tit2-p04", "uaslp-tit2-p06", "uaslp-tit2-p07",
  ]);

  const groupOrder = {extra: 0, tit: 1, reg: 2};
  const orderParts = (id) => {
    const match = id.match(/^uaslp-(extra|tit|reg)(\d*)-p(\d+)$/);
    assert.ok(match, `${id} has a recognized exam ID`);
    return [groupOrder[match[1]], Number(match[2] || 0), Number(match[3])];
  };
  for (let index = 1; index < sortedIds.length; index += 1) {
    const previous = orderParts(sortedIds[index - 1]);
    const current = orderParts(sortedIds[index]);
    assert.ok(
      previous[0] < current[0]
        || (previous[0] === current[0] && previous[1] < current[1])
        || (previous[0] === current[0] && previous[1] === current[1] && previous[2] <= current[2]),
      `${sortedIds[index - 1]} precedes ${sortedIds[index]} in requested order`,
    );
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
