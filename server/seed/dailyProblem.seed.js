
import "dotenv/config";

import connectDB from "../config/connectDB.js";
import DailyProblem from "../models/dailyProblem.model.js";

const seedDailyProblem = async () => {
  try {
    await connectDB();

    const problem = {
      title: "Two Sum",
      slug: "two-sum",
      date: "2026-12-11",

      description:
        "Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to the target. You may assume that each input has exactly one solution, and you may not use the same element twice.",

      difficulty: "Easy",

      topics: ["Array", "HashMap"],

      examples: [
        {
          input: "nums = [2,7,11,15], target = 9",
          output: "[0,1]",
          explanation: "nums[0] + nums[1] = 2 + 7 = 9."
        },
        {
          input: "nums = [3,2,4], target = 6",
          output: "[1,2]",
          explanation: "nums[1] + nums[2] = 2 + 4 = 6."
        }
      ],

      constraints: [
        "2 <= nums.length <= 10000",
        "-1000000000 <= nums[i] <= 1000000000",
        "-1000000000 <= target <= 1000000000",
        "Only one valid answer exists."
      ],

      hints: [
        "Think about using a HashMap.",
        "For every number, calculate the complement needed to reach the target."
      ],

      starterCode: {
        java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {

    }
}`,

        cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {

    }
};`,

        python: `class Solution:
    def twoSum(self, nums, target):
        pass`
      },

      // Problem-specific execution templates
      // {{USER_CODE}} will be replaced by the user's solution.

      driverCode: {
        java: `
import java.util.*;
import java.util.regex.*;

{{USER_CODE}}

class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.useDelimiter("\\\\A").next();

        Matcher matcher = Pattern.compile("-?\\\\d+").matcher(input);
        ArrayList<Integer> values = new ArrayList<>();

        while (matcher.find()) {
            values.add(Integer.parseInt(matcher.group()));
        }

        if (values.size() < 3) {
            System.out.println("Invalid input");
            return;
        }

        int n = values.size() - 1;
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = values.get(i);
        }

        int target = values.get(n);

        Solution solution = new Solution();
        int[] result = solution.twoSum(nums, target);

        System.out.println(Arrays.toString(result));
    }
}`,

        cpp: `
#include <bits/stdc++.h>
using namespace std;

{{USER_CODE}}

int main() {
    string input(
        (istreambuf_iterator<char>(cin)),
        istreambuf_iterator<char>()
    );

    regex pattern("-?[0-9]+");

    sregex_iterator it(input.begin(), input.end(), pattern);
    sregex_iterator end;

    vector<int> values;

    for (; it != end; ++it) {
        values.push_back(stoi(it->str()));
    }

    if (values.size() < 3) {
        cout << "Invalid input";
        return 0;
    }

    int n = values.size() - 1;

    vector<int> nums(
        values.begin(),
        values.end() - 1
    );

    int target = values[n];

    Solution solution;
    vector<int> result = solution.twoSum(nums, target);

    cout << "[";

    for (int i = 0; i < result.size(); i++) {
        if (i > 0) cout << ",";
        cout << result[i];
    }

    cout << "]";

    return 0;
}`,

        python: `
{{USER_CODE}}

import sys
import re

input_data = sys.stdin.read()

values = list(
    map(int, re.findall(r"-?\\d+", input_data))
)

if len(values) < 3:
    print("Invalid input")
else:
    nums = values[:-1]
    target = values[-1]

    solution = Solution()
    result = solution.twoSum(nums, target)

    print(result)
`
      },

      testCases: [
        {
          input: "[2,7,11,15],9",
          expectedOutput: "[0,1]",
          isHidden: false
        },
        {
          input: "[3,2,4],6",
          expectedOutput: "[1,2]",
          isHidden: false
        },
        {
          input: "[3,3],6",
          expectedOutput: "[0,1]",
          isHidden: true
        }
      ],

      explanation:
        "Use a HashMap to store previously visited numbers and their indices. For each number, check whether its complement exists.",

      solution: {
        java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];

            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }

            map.put(nums[i], i);
        }

        return new int[]{};
    }
}`,

        cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;

        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];

            if (mp.find(complement) != mp.end()) {
                return {mp[complement], i};
            }

            mp[nums[i]] = i;
        }

        return {};
    }
};`,

        python: `class Solution:
    def twoSum(self, nums, target):
        seen = {}

        for i, num in enumerate(nums):
            complement = target - num

            if complement in seen:
                return [seen[complement], i]

            seen[num] = i

        return []`
      }
    };

    const updatedProblem = await DailyProblem.findOneAndUpdate(
      { slug: problem.slug },
      { $set: problem },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    console.log("Daily Problem updated successfully!");
    console.log("Title:", updatedProblem.title);
    console.log("Date:", updatedProblem.date);
    console.log("Languages: Java, C++, Python");
    console.log("Driver templates: Updated");

    process.exit(0);

  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDailyProblem();
