
import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/connectDB.js";
import DailyProblem from "../models/dailyProblem.model.js";

const verifyProblemBank = async () => {
  try {
    await connectDB();

    const problems = await DailyProblem.find({})
      .select(
        "title slug difficulty starterCode driverCode testCases solution explanation"
      )
      .lean();

    const requiredLanguages = ["java", "cpp", "python"];

    let validCount = 0;
    let invalidCount = 0;

    const difficultyCount = {
      Easy: 0,
      Medium: 0,
      Hard: 0
    };

    console.log("\n========== PROBLEM BANK AUDIT ==========\n");

    for (const problem of problems) {
      const errors = [];

      for (const language of requiredLanguages) {
        if (!problem.starterCode?.[language]) {
          errors.push(`Missing ${language} starter code`);
        }

        if (
          !problem.driverCode?.[language]?.includes("{{USER_CODE}}")
        ) {
          errors.push(`Invalid ${language} driver code`);
        }

        if (!problem.solution?.[language]) {
          errors.push(`Missing ${language} solution`);
        }
      }

      if (!Array.isArray(problem.testCases) || !problem.testCases.length) {
        errors.push("Missing test cases");
      } else {
        problem.testCases.forEach((test, index) => {
          if (typeof test.input !== "string") {
            errors.push(`Test ${index + 1}: invalid input`);
          }

          if (typeof test.expectedOutput !== "string") {
            errors.push(`Test ${index + 1}: invalid expected output`);
          }
        });
      }

      if (!problem.explanation) {
        errors.push("Missing explanation");
      }

      if (errors.length) {
        invalidCount++;

        console.log(`❌ ${problem.title}`);
        errors.forEach(error => console.log(`   - ${error}`));
      } else {
        validCount++;
        difficultyCount[problem.difficulty]++;
        console.log(`✅ ${problem.title}`);
      }
    }

    console.log("\n========== FINAL REPORT ==========");
    console.log(`Total database records: ${problems.length}`);
    console.log(`Valid records: ${validCount}`);
    console.log(`Invalid records: ${invalidCount}`);

    console.log("\nDifficulty distribution:");
    console.log(`Easy: ${difficultyCount.Easy}`);
    console.log(`Medium: ${difficultyCount.Medium}`);
    console.log(`Hard: ${difficultyCount.Hard}`);

  } catch (error) {
    console.error("Verification failed:", error.message);
    process.exitCode = 1;
  } finally {
    await DailyProblem.db?.close();
  }
};

verifyProblemBank();
