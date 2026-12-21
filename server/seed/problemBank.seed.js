
import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/connectDB.js";
import DailyProblem from "../models/dailyProblem.model.js";

import easyProblems from "./problems/easy.problems.js";
import mediumProblems from "./problems/medium.problems.js";
import hardProblems from "./problems/hard.problems.js";

import {
  validateProblem,
  prepareProblem
} from "./problemHelpers.js";

const problems = [
  ...easyProblems,
  ...mediumProblems,
  ...hardProblems
];

const seedProblemBank = async () => {
  try {
    await connectDB();

    console.log("\n========== VALIDATION ==========\n");

    const preparedProblems = [];
    const seenSlugs = new Set();

    let invalidCount = 0;

    for (const originalProblem of problems) {
      const problem = prepareProblem(originalProblem);

      if (seenSlugs.has(problem.slug)) {
        console.log(`Duplicate slug: ${problem.slug}`);
        invalidCount++;
        continue;
      }

      seenSlugs.add(problem.slug);

      const errors = validateProblem(problem);

      if (errors.length > 0) {
        invalidCount++;

        console.log(`\nInvalid: ${problem.title}`);
        errors.forEach(error => console.log(`- ${error}`));

        continue;
      }

      for (let i = 0; i < problem.testCases.length; i++) {
        const testCase = problem.testCases[i];

        if (
          typeof testCase.input !== "string" ||
          typeof testCase.expectedOutput !== "string"
        ) {
          invalidCount++;
          console.log(
            `Invalid test case ${i + 1}: ${problem.title}`
          );
          break;
        }
      }

      preparedProblems.push(problem);
    }

    console.log(`Total: ${problems.length}`);
    console.log(`Valid: ${preparedProblems.length}`);
    console.log(`Invalid: ${invalidCount}`);

    if (invalidCount > 0) {
      throw new Error("Fix validation errors before syncing.");
    }

    console.log("\n========== DATABASE SYNC ==========\n");

    let insertedCount = 0;
    let updatedCount = 0;
    let unchangedCount = 0;

    for (const problem of preparedProblems) {
      const { date, _id, ...problemData } = problem;

      const existing = await DailyProblem.findOne({
        slug: problem.slug
      }).select("_id date").lean();

      if (existing) {
        await DailyProblem.updateOne(
          { slug: problem.slug },
          {
            $set: problemData
          },
          {
            runValidators: true
          }
        );

        updatedCount++;
        console.log(`Updated: ${problem.title}`);
      } else {
        await DailyProblem.create({
          ...problemData,
          date: date ?? null
        });

        insertedCount++;
        console.log(`Inserted: ${problem.title}`);
      }
    }

    console.log("\n========== SYNC SUMMARY ==========");
    console.log(`Total definitions: ${problems.length}`);
    console.log(`Inserted: ${insertedCount}`);
    console.log(`Updated: ${updatedCount}`);
    console.log(`Unchanged: ${unchangedCount}`);

    console.log("\nProblem bank synchronization completed!");

  } catch (error) {
    console.error("\nProblem bank synchronization failed:");
    console.error(error.message);

    process.exitCode = 1;

  } finally {
    try {
      await DailyProblem.db?.close();
      console.log("\nMongoDB connection closed.");
    } catch (error) {
      console.error(error.message);
    }
  }
};

seedProblemBank();
