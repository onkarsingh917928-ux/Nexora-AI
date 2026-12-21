
const REQUIRED_LANGUAGES = ["java", "cpp", "python"];

export const validateProblem = (problem) => {
  const errors = [];

  if (!problem.title) errors.push("Missing title");
  if (!problem.slug) errors.push("Missing slug");
  if (!problem.difficulty) errors.push("Missing difficulty");
  if (!problem.description) errors.push("Missing description");

  for (const language of REQUIRED_LANGUAGES) {
    if (!problem.starterCode?.[language]) {
      errors.push(`Missing ${language} starter code`);
    }

    if (!problem.driverCode?.[language]) {
      errors.push(`Missing ${language} driver code`);
    } else if (!problem.driverCode[language].includes("{{USER_CODE}}")) {
      errors.push(`${language} driver must contain {{USER_CODE}}`);
    }

    if (!problem.solution?.[language]) {
      errors.push(`Missing ${language} solution`);
    }
  }

  if (!Array.isArray(problem.testCases) || problem.testCases.length === 0) {
    errors.push("At least one test case is required");
  } else {
    problem.testCases.forEach((testCase, index) => {
      if (testCase.input === undefined) {
        errors.push(`Test case ${index + 1}: missing input`);
      }

      if (testCase.expectedOutput === undefined) {
        errors.push(`Test case ${index + 1}: missing expectedOutput`);
      }
    });
  }

  if (!problem.explanation) {
    errors.push("Missing explanation");
  }

  return errors;
};

export const prepareProblem = (problem) => {
  return {
    ...problem,
    title: problem.title.trim(),
    slug: problem.slug.trim().toLowerCase(),
    difficulty: problem.difficulty.trim(),
    topics: problem.topics || [],
    examples: problem.examples || [],
    constraints: problem.constraints || [],
    hints: problem.hints || [],
  };
};

export { REQUIRED_LANGUAGES };
