function runTests() {
  const testCases = [
    {
      property: "font-size",
      declaration1: "clamp(1rem, 2vw, 2rem)",
      declaration2: "--double(1rem)",
      description: "@function fallback",
    },
    {
      property: "color",
      declaration1: "red",
      declaration2: "oklch(0.5 0.2 240)",
      description: "Control (both widely supported)",
    },
  ];

  // Find the rule for .test-element in the CSSOM
  let testRule = null;

  for (const sheet of document.styleSheets) {
    for (const rule of sheet.cssRules) {
      if (!(rule instanceof CSSStyleRule)) {
        continue;
      }

      if (rule.selectorText === ".test-element") {
        testRule = rule;
        break;
      }
    }

    if (testRule) {
      break;
    }
  }

  const interpretationContainer = document.getElementById("interpretation");

  if (!interpretationContainer) {
    return;
  }

  if (!testRule) {
    interpretationContainer.innerHTML = "<p>Could not find the test rule in the CSSOM.</p>";
    return;
  }

  const tbody = document.getElementById("results-body");
  const results = [];

  for (const test of testCases) {
    const retained = testRule.style.getPropertyValue(test.property);
    const isSecond = retained.trim() === test.declaration2;
    const isFirst = retained.trim() === test.declaration1;

    let winnerLabel = "Unknown";

    if (isSecond) {
      winnerLabel = "Declaration 2";
    } else if (isFirst) {
      winnerLabel = "Declaration 1";
    }

    results.push({
      ...test,
      retained: retained,
      winner: winnerLabel,
      secondWon: isSecond,
    });

    const row = document.createElement("tr");
    row.innerHTML = `
  <td><code>${test.property}</code></td>
  <td><code>${test.declaration1}</code></td>
  <td><code>${test.declaration2}</code></td>
  <td><code>${retained || "(empty)"}</code></td>
  <td class="retained ${isSecond ? "yes" : isFirst ? "no" : ""}">${winnerLabel}</td>
`;
    tbody?.appendChild(row);
  }

  const functionSupported = results[0].secondWon;
  const [supported, notSupported]: HTMLElement[] = Array.from(
    document.querySelectorAll("[class*='supported']"),
  );

  if (functionSupported) {
    supported.hidden = false;
  } else {
    notSupported.hidden = false;
  }
}

// Show the script source
const scriptSource = document.getElementById("script-source");

if (scriptSource) {
  scriptSource.textContent = runTests.toString();
}

runTests();
