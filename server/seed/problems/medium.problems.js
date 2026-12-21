
const mediumProblems = [

{
  title: "3Sum",
  slug: "3sum",
  difficulty: "Medium",
  topics: ["Array", "Two Pointers", "Sorting"],
  description:
    "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that the sum of the three elements is zero.",
  examples: [
    {
      input: "nums = [-1,0,1,2,-1,-4]",
      output: "[[-1,-1,2],[-1,0,1]]",
      explanation: "The unique triplets whose sum is zero are [-1,-1,2] and [-1,0,1]."
    },
    {
      input: "nums = [0,1,1]",
      output: "[]",
      explanation: "No triplet has a sum of zero."
    }
  ],
  constraints: [
    "3 <= nums.length <= 3000",
    "-100000 <= nums[i] <= 100000"
  ],
  hints: [
    "Sort the array first.",
    "Fix one element and use two pointers to find the remaining pair.",
    "Skip duplicate values to avoid duplicate triplets."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {

    }
};`,
    python: `from typing import List

class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        List<List<Integer>> result = new Solution().threeSum(nums);
        result.sort((a, b) -> {
            for (int i = 0; i < 3; i++) {
                int cmp = Integer.compare(a.get(i), b.get(i));
                if (cmp != 0) return cmp;
            }
            return 0;
        });

        System.out.print("[");
        for (int i = 0; i < result.size(); i++) {
            if (i > 0) System.out.print(",");
            System.out.print(result.get(i).toString().replace(" ", ""));
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    auto result = Solution().threeSum(nums);
    sort(result.begin(), result.end());

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i) cout << ",";
        cout << "[" << result[i][0] << "," << result[i][1]
             << "," << result[i][2] << "]";
    }
    cout << "]";
    return 0;
}`,
    python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:1+n]

result = Solution().threeSum(nums)
result.sort()
print(str(result).replace(" ", ""))`
  },

  testCases: [
    {
      input: "6\n-1 0 1 2 -1 -4",
      expectedOutput: "[[-1,-1,2],[-1,0,1]]"
    },
    {
      input: "3\n0 1 1",
      expectedOutput: "[]"
    },
    {
      input: "5\n0 0 0 0 0",
      expectedOutput: "[[0,0,0]]"
    }
  ],

  explanation:
    "Sort the array, fix one element, and use two pointers to find pairs whose sum equals the negative of the fixed element. Skip duplicate values to ensure unique triplets.",

  solution: {
    java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> ans = new ArrayList<>();

        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;

            int left = i + 1;
            int right = nums.length - 1;

            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];

                if (sum == 0) {
                    ans.add(Arrays.asList(
                        nums[i], nums[left], nums[right]
                    ));

                    left++;
                    right--;

                    while (left < right &&
                           nums[left] == nums[left - 1]) left++;

                    while (left < right &&
                           nums[right] == nums[right + 1]) right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return ans;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> ans;

        for (int i = 0; i < nums.size() - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;

            int left = i + 1;
            int right = nums.size() - 1;

            while (left < right) {
                long long sum = (long long)nums[i] +
                                nums[left] + nums[right];

                if (sum == 0) {
                    ans.push_back({
                        nums[i], nums[left], nums[right]
                    });

                    left++;
                    right--;

                    while (left < right &&
                           nums[left] == nums[left - 1]) left++;

                    while (left < right &&
                           nums[right] == nums[right + 1]) right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return ans;
    }
};`,
    python: `from typing import List

class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        ans = []

        for i in range(len(nums) - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue

            left = i + 1
            right = len(nums) - 1

            while left < right:
                total = nums[i] + nums[left] + nums[right]

                if total == 0:
                    ans.append([nums[i], nums[left], nums[right]])
                    left += 1
                    right -= 1

                    while left < right and nums[left] == nums[left - 1]:
                        left += 1

                    while left < right and nums[right] == nums[right + 1]:
                        right -= 1

                elif total < 0:
                    left += 1
                else:
                    right -= 1

        return ans`
  }
},

  
{
  title: "Container With Most Water",
  slug: "container-with-most-water",
  difficulty: "Medium",
  topics: ["Array", "Two Pointers", "Greedy"],

  description:
    "You are given an integer array height of length n. There are n vertical lines where the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container that can hold the maximum amount of water. Return the maximum amount of water.",

  examples: [
    {
      input: "height = [1,8,6,2,5,4,8,3,7]",
      output: "49",
      explanation:
        "The lines at indices 1 and 8 form a container with width 7 and height 7. Area = 7 * 7 = 49."
    },
    {
      input: "height = [1,1]",
      output: "1",
      explanation:
        "The only possible container has width 1 and height 1."
    }
  ],

  constraints: [
    "n == height.length",
    "2 <= n <= 100000",
    "0 <= height[i] <= 10000"
  ],

  hints: [
    "Start with two pointers at the two ends of the array.",
    "Calculate the area using width multiplied by the smaller height.",
    "Move the pointer pointing to the smaller height.",
    "Keep track of the maximum area."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public int maxArea(int[] height) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int maxArea(vector<int>& height) {

    }
};`,
    python: `class Solution:
    def maxArea(self, height: List[int]):

`
  },

  driverCode: {
    java: `{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] height = new int[n];

        for (int i = 0; i < n; i++) {
            height[i] = sc.nextInt();
        }

        Solution solution = new Solution();
        System.out.println(solution.maxArea(height));
        sc.close();
    }
}`,
    cpp: `{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> height(n);

    for (int i = 0; i < n; i++) {
        cin >> height[i];
    }

    Solution solution;
    cout << solution.maxArea(height) << endl;

    return 0;
}`,
    python: `{{USER_CODE}}

import sys

data = list(map(int, sys.stdin.read().split()))

n = data[0]
height = data[1:n + 1]

solution = Solution()
print(solution.maxArea(height))`
  },

  testCases: [
    {
      input: "9\n1 8 6 2 5 4 8 3 7",
      expectedOutput: "49"
    },
    {
      input: "2\n1 1",
      expectedOutput: "1"
    },
    {
      input: "4\n1 2 1 3",
      expectedOutput: "3"
    },
    {
      input: "5\n1 2 3 4 5",
      expectedOutput: "6"
    }
  ],

  explanation:
    "Use the two-pointer technique. Initialize left at 0 and right at n-1. Calculate the area as (right-left) multiplied by the minimum of height[left] and height[right]. Update the maximum area. Move the pointer with the smaller height inward because moving the taller pointer cannot improve the limiting height. Continue until both pointers meet. This takes O(n) time and O(1) extra space.",

  solution: {
    java: `import java.util.*;

class Solution {
    public int maxArea(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int maxWater = 0;

        while (left < right) {
            int width = right - left;
            int currentHeight = Math.min(height[left], height[right]);

            maxWater = Math.max(maxWater, width * currentHeight);

            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxWater;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int maxArea(vector<int>& height) {
        int left = 0;
        int right = height.size() - 1;
        int maxWater = 0;

        while (left < right) {
            int width = right - left;
            int currentHeight = min(height[left], height[right]);

            maxWater = max(maxWater, width * currentHeight);

            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxWater;
    }
};`,
    python: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        left = 0
        right = len(height) - 1
        max_water = 0

        while left < right:
            width = right - left
            current_height = min(height[left], height[right])

            max_water = max(max_water, width * current_height)

            if height[left] < height[right]:
                left += 1
            else:
                right -= 1

        return max_water`
  }
},

 
{
  title: "Product of Array Except Self",
  slug: "product-of-array-except-self",
  difficulty: "Medium",
  topics: ["Array", "Prefix Sum"],

  description:
    "Return an array answer such that answer[i] is equal to the product of all elements of nums except nums[i], without using division.",

  examples: [
    {
      input: "nums = [1,2,3,4]",
      output: "[24,12,8,6]",
      explanation: "Each position contains the product of all other elements."
    },
    {
      input: "nums = [-1,1,0,-3,3]",
      output: "[0,0,9,0,0]",
      explanation: "The zero in the array makes most products zero."
    }
  ],

  constraints: [
    "2 <= nums.length <= 100000",
    "-30 <= nums[i] <= 30",
    "The product of any prefix or suffix fits in a 32-bit integer."
  ],

  hints: [
    "Calculate the product of all elements to the left of each index.",
    "Then multiply by the product of all elements to the right.",
    "Do not use division."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public int[] productExceptSelf(int[] nums) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {

    }
};`,
    python: `from typing import List

class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        int[] result = new Solution().productExceptSelf(nums);
        System.out.println(Arrays.toString(result).replace(" ", ""));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;

    vector<int> nums(n);
    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    vector<int> result = Solution().productExceptSelf(nums);

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i) cout << ",";
        cout << result[i];
    }
    cout << "]";

    return 0;
}`,
    python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:n + 1]

result = Solution().productExceptSelf(nums)
print(str(result).replace(" ", ""))`
  },

  testCases: [
    {
      input: "4\n1 2 3 4",
      expectedOutput: "[24,12,8,6]"
    },
    {
      input: "5\n-1 1 0 -3 3",
      expectedOutput: "[0,0,9,0,0]"
    },
    {
      input: "2\n3 5",
      expectedOutput: "[5,3]"
    }
  ],

  explanation:
    "Use two passes. In the first pass, store the product of all elements to the left of each index. In the second pass, multiply each position by the running product of elements to its right. This avoids division and takes O(n) time with O(1) extra space apart from the output array.",

  solution: {
    java: `import java.util.*;

class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];

        int prefix = 1;

        for (int i = 0; i < n; i++) {
            result[i] = prefix;
            prefix *= nums[i];
        }

        int suffix = 1;

        for (int i = n - 1; i >= 0; i--) {
            result[i] *= suffix;
            suffix *= nums[i];
        }

        return result;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> result(n, 1);

        int prefix = 1;

        for (int i = 0; i < n; i++) {
            result[i] = prefix;
            prefix *= nums[i];
        }

        int suffix = 1;

        for (int i = n - 1; i >= 0; i--) {
            result[i] *= suffix;
            suffix *= nums[i];
        }

        return result;
    }
};`,
    python: `from typing import List

class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        result = [1] * n

        prefix = 1

        for i in range(n):
            result[i] = prefix
            prefix *= nums[i]

        suffix = 1

        for i in range(n - 1, -1, -1):
            result[i] *= suffix
            suffix *= nums[i]

        return result`
  }
},

  
{
  title: "Longest Substring Without Repeating Characters",
  slug: "longest-substring-without-repeating-characters",
  difficulty: "Medium",
  topics: ["String", "Sliding Window", "HashMap"],

  description:
    "Find the length of the longest substring without repeating characters.",

  examples: [
    {
      input: 's = "abcabcbb"',
      output: "3",
      explanation: 'The longest substring is "abc".'
    },
    {
      input: 's = "bbbbb"',
      output: "1",
      explanation: 'The longest substring is "b".'
    },
    {
      input: 's = "pwwkew"',
      output: "3",
      explanation: 'The longest substring is "wke".'
    }
  ],

  constraints: [
    "0 <= s.length <= 50000",
    "s consists of English letters, digits, symbols and spaces."
  ],

  hints: [
    "Use a sliding window.",
    "Store the last seen index of each character.",
    "Move the left boundary when a repeated character is found."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {

    }
};`,
    python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";

        System.out.println(
            new Solution().lengthOfLongestSubstring(s)
        );
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    string s;
    getline(cin, s);

    cout << Solution().lengthOfLongestSubstring(s);
    return 0;
}`,
    python: `{{USER_CODE}}
import sys

s = sys.stdin.readline().rstrip("\\n")
print(Solution().lengthOfLongestSubstring(s))`
  },

  testCases: [
    {
      input: "abcabcbb",
      expectedOutput: "3"
    },
    {
      input: "bbbbb",
      expectedOutput: "1"
    },
    {
      input: "pwwkew",
      expectedOutput: "3"
    },
    {
    input: "\n",
    expectedOutput: "0"
    },
    {
      input: "abcdef",
      expectedOutput: "6"
    }
  ],

  explanation:
    "Use a sliding window with a HashMap that stores each character's most recent index. When a repeated character occurs inside the current window, move the left boundary to one position after its previous occurrence. Update the maximum window length at every step. Time complexity is O(n).",

  solution: {
    java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> map = new HashMap<>();

        int left = 0;
        int maxLength = 0;

        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);

            if (map.containsKey(ch)) {
                left = Math.max(left, map.get(ch) + 1);
            }

            map.put(ch, right);

            maxLength = Math.max(
                maxLength,
                right - left + 1
            );
        }

        return maxLength;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> lastSeen;

        int left = 0;
        int maxLength = 0;

        for (int right = 0; right < s.size(); right++) {
            char ch = s[right];

            if (lastSeen.count(ch)) {
                left = max(left, lastSeen[ch] + 1);
            }

            lastSeen[ch] = right;

            maxLength = max(
                maxLength,
                right - left + 1
            );
        }

        return maxLength;
    }
};`,
    python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}

        left = 0
        max_length = 0

        for right, ch in enumerate(s):
            if ch in last_seen:
                left = max(left, last_seen[ch] + 1)

            last_seen[ch] = right

            max_length = max(
                max_length,
                right - left + 1
            )

        return max_length`
  }
},

  
{
  title: "Group Anagrams",
  slug: "group-anagrams",
  difficulty: "Medium",
  topics: ["Array", "String", "HashMap"],

  description:
    "Group strings that are anagrams of each other. Return the groups in any order.",

  examples: [
    {
      input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
      output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
      explanation: "Words with matching character frequencies belong together."
    },
    {
      input: 'strs = [""]',
      output: '[[""]]',
      explanation: "The empty string forms one group."
    },
    {
      input: 'strs = ["a"]',
      output: '[["a"]]',
      explanation: "There is only one string."
    }
  ],

  constraints: [
    "1 <= strs.length <= 10000",
    "0 <= strs[i].length <= 100",
    "strs[i] consists of lowercase English letters."
  ],

  hints: [
    "Sort each word to create a common key for anagrams.",
    "Use a HashMap to collect words with the same key.",
    "Sort the final groups to make output deterministic."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {

    }
};`,
    python: `from typing import List

class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        String[] strs = new String[n];

        for (int i = 0; i < n; i++) {
            strs[i] = sc.nextLine();
        }

        List<List<String>> result =
            new Solution().groupAnagrams(strs);

        for (List<String> group : result) {
            Collections.sort(group);
        }

        result.sort((a, b) -> {
            int limit = Math.min(a.size(), b.size());

            for (int i = 0; i < limit; i++) {
                int cmp = a.get(i).compareTo(b.get(i));
                if (cmp != 0) return cmp;
            }

            return Integer.compare(a.size(), b.size());
        });

        System.out.print("[");
        for (int i = 0; i < result.size(); i++) {
            if (i > 0) System.out.print(",");
            System.out.print("[");
            for (int j = 0; j < result.get(i).size(); j++) {
                if (j > 0) System.out.print(",");
                System.out.print("\\"" + result.get(i).get(j) + "\\"");
            }
            System.out.print("]");
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    cin.ignore(numeric_limits<streamsize>::max(), '\\n');

    vector<string> strs(n);

    for (int i = 0; i < n; i++) {
        getline(cin, strs[i]);
    }

    auto result = Solution().groupAnagrams(strs);

    for (auto& group : result) {
        sort(group.begin(), group.end());
    }

    sort(result.begin(), result.end());

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i) cout << ",";
        cout << "[";
        for (int j = 0; j < result[i].size(); j++) {
            if (j) cout << ",";
            cout << "\\"" << result[i][j] << "\\"";
        }
        cout << "]";
    }
    cout << "]";

    return 0;
}`,
    python: `import sys
{{USER_CODE}}

lines = sys.stdin.read().splitlines()
n = int(lines[0])
strs = lines[1:1+n]

result = Solution().groupAnagrams(strs)

for group in result:
    group.sort()

result.sort()

print(str(result).replace("'", '"').replace(" ", ""))`
  },

  testCases: [
    {
      input: "6\neat\ntea\ntan\nate\nnat\nbat",
      expectedOutput: '[["ate","eat","tea"],["bat"],["nat","tan"]]'
    },
    {
      input: "1\n",
      expectedOutput: '[[""]]'
    },
    {
      input: "3\na\nb\na",
      expectedOutput: '[["a","a"],["b"]]'
    }
  ],

  explanation:
    "Sort the characters of each word to create a canonical key. Words with the same sorted key are anagrams and are stored in the same HashMap group. Sort the groups and their elements in the driver so that the output is consistent across languages.",

  solution: {
    java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();

        for (String word : strs) {
            char[] chars = word.toCharArray();
            Arrays.sort(chars);

            String key = new String(chars);

            map.computeIfAbsent(
                key,
                k -> new ArrayList<>()
            ).add(word);
        }

        return new ArrayList<>(map.values());
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;

        for (string word : strs) {
            string key = word;
            sort(key.begin(), key.end());

            groups[key].push_back(word);
        }

        vector<vector<string>> result;

        for (auto& entry : groups) {
            result.push_back(entry.second);
        }

        return result;
    }
};`,
    python: `from typing import List
from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = defaultdict(list)

        for word in strs:
            key = ''.join(sorted(word))
            groups[key].append(word)

        return list(groups.values())`
  }
},

  
{
  title: "Search in Rotated Sorted Array",
  slug: "search-in-rotated-sorted-array",
  difficulty: "Medium",
  topics: ["Array", "Binary Search"],

  description:
    "Search for target in a rotated sorted array of distinct integers. Return its index or -1 if it is not present.",

  examples: [
    {
      input: "nums = [4,5,6,7,0,1,2], target = 0",
      output: "4",
      explanation: "The target is present at index 4."
    },
    {
      input: "nums = [4,5,6,7,0,1,2], target = 3",
      output: "-1",
      explanation: "The target is not present."
    }
  ],

  constraints: [
    "1 <= nums.length <= 5000",
    "-10000 <= nums[i] <= 10000",
    "All values of nums are unique.",
    "nums is originally sorted in ascending order and then rotated."
  ],

  hints: [
    "Use binary search.",
    "At least one half of the current search range is sorted.",
    "Determine whether the target belongs to the sorted half."
  ],

  starterCode: {
    java: `class Solution {
    public int search(int[] nums, int target) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {

    }
};`,
    python: `from typing import List

class Solution:
    def search(self, nums: List[int], target: int) -> int:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        int target = sc.nextInt();

        System.out.println(
            new Solution().search(nums, target)
        );
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int target;
    cin >> target;

    cout << Solution().search(nums, target);
    return 0;
}`,
    python: `import sys
from typing import List
{{USER_CODE}}

data = list(map(int, sys.stdin.read().split()))

n = data[0]
nums = data[1:1+n]
target = data[n+1]

print(Solution().search(nums, target))`
  },

  testCases: [
    {
      input: "7\n4 5 6 7 0 1 2\n0",
      expectedOutput: "4"
    },
    {
      input: "7\n4 5 6 7 0 1 2\n3",
      expectedOutput: "-1"
    },
    {
      input: "1\n1\n0",
      expectedOutput: "-1"
    },
    {
      input: "1\n5\n5",
      expectedOutput: "0"
    },
    {
      input: "5\n6 7 8 1 2\n8",
      expectedOutput: "2"
    }
  ],

  explanation:
    "Apply modified binary search. If the left half is sorted, check whether the target lies between its boundaries. Otherwise, the right half must be sorted, so check that half. Discard the half that cannot contain the target. Time complexity is O(log n) and extra space is O(1).",

  solution: {
    java: `class Solution {
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {
                return mid;
            }

            if (nums[left] <= nums[mid]) {
                if (target >= nums[left] && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (target > nums[mid] && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }

        return -1;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0;
        int right = nums.size() - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {
                return mid;
            }

            if (nums[left] <= nums[mid]) {
                if (target >= nums[left] && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (target > nums[mid] && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }

        return -1;
    }
};`,
    python: `from typing import List

class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left = 0
        right = len(nums) - 1

        while left <= right:
            mid = left + (right - left) // 2

            if nums[mid] == target:
                return mid

            if nums[left] <= nums[mid]:
                if nums[left] <= target < nums[mid]:
                    right = mid - 1
                else:
                    left = mid + 1
            else:
                if nums[mid] < target <= nums[right]:
                    left = mid + 1
                else:
                    right = mid - 1

        return -1`
  }
},

 
{
  title: "Subarray Sum Equals K",
  slug: "subarray-sum-equals-k",
  difficulty: "Medium",
  topics: ["Array", "Prefix Sum", "HashMap"],

  description:
    "Return the total number of continuous subarrays whose sum equals k.",

  examples: [
    {
      input: "nums = [1,1,1], k = 2",
      output: "2",
      explanation: "The subarrays [1,1] at indices 0-1 and 1-2 have sum 2."
    },
    {
      input: "nums = [1,2,3], k = 3",
      output: "2",
      explanation: "The subarrays [1,2] and [3] have sum 3."
    }
  ],

  constraints: [
    "1 <= nums.length <= 20000",
    "-1000 <= nums[i] <= 1000",
    "-10000000 <= k <= 10000000"
  ],

  hints: [
    "Maintain a running prefix sum.",
    "For current prefix sum, look for previous prefix sums equal to currentSum - k.",
    "Store the frequency of every prefix sum in a HashMap."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {

    }
};`,
    python: `from typing import List

class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        int k = sc.nextInt();

        System.out.println(
            new Solution().subarraySum(nums, k)
        );
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    int k;
    cin >> k;

    cout << Solution().subarraySum(nums, k);
    return 0;
}`,
    python: `import sys
from typing import List
{{USER_CODE}}

data = list(map(int, sys.stdin.read().split()))

n = data[0]
nums = data[1:1+n]
k = data[n+1]

print(Solution().subarraySum(nums, k))`
  },

  testCases: [
    {
      input: "3\n1 1 1\n2",
      expectedOutput: "2"
    },
    {
      input: "3\n1 2 3\n3",
      expectedOutput: "2"
    },
    {
      input: "3\n1 -1 0\n0",
      expectedOutput: "3"
    },
    {
      input: "5\n1 2 3 4 5\n5",
      expectedOutput: "2"
    },
    {
      input: "3\n0 0 0\n0",
      expectedOutput: "6"
    }
  ],

  explanation:
    "Maintain a running prefix sum and a HashMap storing how often each prefix sum has appeared. Initially, prefix sum zero occurs once. For each element, add it to the running sum. The number of subarrays ending at the current index with sum k equals the frequency of prefixSum - k. Add that frequency to the answer, then update the current prefix sum frequency. Time complexity is O(n) on average.",

  solution: {
    java: `import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> map = new HashMap<>();

        map.put(0, 1);

        int prefixSum = 0;
        int count = 0;

        for (int num : nums) {
            prefixSum += num;

            count += map.getOrDefault(prefixSum - k, 0);

            map.put(
                prefixSum,
                map.getOrDefault(prefixSum, 0) + 1
            );
        }

        return count;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> freq;

        freq[0] = 1;

        int prefixSum = 0;
        int count = 0;

        for (int num : nums) {
            prefixSum += num;

            count += freq[prefixSum - k];

            freq[prefixSum]++;
        }

        return count;
    }
};`,
    python: `from typing import List

class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        freq = {0: 1}

        prefix_sum = 0
        count = 0

        for num in nums:
            prefix_sum += num

            count += freq.get(prefix_sum - k, 0)

            freq[prefix_sum] = freq.get(prefix_sum, 0) + 1

        return count`
  }
},

  
{
  title: "Daily Temperatures",
  slug: "daily-temperatures",
  difficulty: "Medium",
  topics: ["Array", "Stack", "Monotonic Stack"],

  description:
    "For each day, find how many days you must wait until a warmer temperature. Return zero if no warmer day exists.",

  examples: [
    {
      input: "temperatures = [73,74,75,71,69,72,76,73]",
      output: "[1,1,4,2,1,1,0,0]",
      explanation: "Each value is the number of days until a warmer temperature."
    },
    {
      input: "temperatures = [30,40,50,60]",
      output: "[1,1,1,0]",
      explanation: "Every day except the last has a warmer following day."
    },
    {
      input: "temperatures = [30,60,90]",
      output: "[1,1,0]",
      explanation: "The first two days each have a warmer next day."
    }
  ],

  constraints: [
    "1 <= temperatures.length <= 100000",
    "30 <= temperatures[i] <= 100"
  ],

  hints: [
    "Use a stack to store indices of unresolved days.",
    "Maintain a decreasing stack of temperatures.",
    "When a warmer temperature appears, resolve previous indices."
  ],

  starterCode: {
    java: `import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {

    }
};`,
    python: `from typing import List

class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] temperatures = new int[n];

        for (int i = 0; i < n; i++) {
            temperatures[i] = sc.nextInt();
        }

        int[] result =
            new Solution().dailyTemperatures(temperatures);

        System.out.println(Arrays.toString(result).replace(" ", ""));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;

    vector<int> temperatures(n);

    for (int i = 0; i < n; i++) {
        cin >> temperatures[i];
    }

    vector<int> result =
        Solution().dailyTemperatures(temperatures);

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i) cout << ",";
        cout << result[i];
    }
    cout << "]";

    return 0;
}`,
    python: `import sys
from typing import List
{{USER_CODE}}

data = list(map(int, sys.stdin.read().split()))

n = data[0]
temperatures = data[1:1+n]

result = Solution().dailyTemperatures(temperatures)
print(str(result).replace(" ", ""))`
  },

  testCases: [
    {
      input: "8\n73 74 75 71 69 72 76 73",
      expectedOutput: "[1,1,4,2,1,1,0,0]"
    },
    {
      input: "4\n30 40 50 60",
      expectedOutput: "[1,1,1,0]"
    },
    {
      input: "3\n30 60 90",
      expectedOutput: "[1,1,0]"
    },
    {
      input: "5\n50 50 50 50 50",
      expectedOutput: "[0,0,0,0,0]"
    }
  ],

  explanation:
    "Use a monotonic decreasing stack of indices. For each temperature, while the current temperature is warmer than the temperature at the index on top of the stack, pop that index and calculate the waiting days as currentIndex - previousIndex. Push the current index after resolving previous days. Every index is pushed and popped at most once, giving O(n) time and O(n) space.",

  solution: {
    java: `import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n];

        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() &&
                   temperatures[i] > temperatures[stack.peek()]) {

                int previous = stack.pop();
                answer[previous] = i - previous;
            }

            stack.push(i);
        }

        return answer;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        int n = temperatures.size();
        vector<int> answer(n, 0);

        stack<int> st;

        for (int i = 0; i < n; i++) {
            while (!st.empty() &&
                   temperatures[i] > temperatures[st.top()]) {

                int previous = st.top();
                st.pop();

                answer[previous] = i - previous;
            }

            st.push(i);
        }

        return answer;
    }
};`,
    python: `from typing import List

class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        n = len(temperatures)
        answer = [0] * n

        stack = []

        for i in range(n):
            while stack and temperatures[i] > temperatures[stack[-1]]:
                previous = stack.pop()
                answer[previous] = i - previous

            stack.append(i)

        return answer`
  }
},

 
{
  title: "Number of Islands",
  slug: "number-of-islands",
  difficulty: "Medium",
  topics: ["Array", "DFS", "BFS", "Matrix"],

  description:
    "Count the number of islands in a grid. An island is formed by connected land cells ('1') in four directions: up, down, left and right.",

  examples: [
    {
      input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]',
      output: "2",
      explanation: "There are two separate islands."
    },
    {
      input: 'grid = [["1","1","1"],["0","1","0"],["1","1","1"]]',
      output: "1",
      explanation: "All land cells are connected into one island."
    }
  ],

  constraints: [
    "1 <= rows, cols <= 300",
    "grid[i][j] is either '0' or '1'."
  ],

  hints: [
    "Traverse every cell in the grid.",
    "When you find unvisited land, increment the island count.",
    "Use DFS to visit all connected land cells."
  ],

  starterCode: {
    java: `class Solution {
    public int numIslands(char[][] grid) {

    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {

    }
};`,
    python: `from typing import List

class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:

`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int rows = sc.nextInt();
        int cols = sc.nextInt();

        char[][] grid = new char[rows][cols];

        for (int i = 0; i < rows; i++) {
            String line = sc.next();
            for (int j = 0; j < cols; j++) {
                grid[i][j] = line.charAt(j);
            }
        }

        System.out.println(new Solution().numIslands(grid));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int rows, cols;
    cin >> rows >> cols;

    vector<vector<char>> grid(rows, vector<char>(cols));

    for (int i = 0; i < rows; i++) {
        string line;
        cin >> line;

        for (int j = 0; j < cols; j++) {
            grid[i][j] = line[j];
        }
    }

    cout << Solution().numIslands(grid);
    return 0;
}`,
    python: `import sys
from typing import List
{{USER_CODE}}

data = sys.stdin.read().split()

rows = int(data[0])
cols = int(data[1])

grid = [
    list(data[i + 2])
    for i in range(rows)
]

print(Solution().numIslands(grid))`
  },

  testCases: [
    {
      input: "3 3\n110\n100\n001",
      expectedOutput: "2"
    },
    {
      input: "3 3\n111\n010\n111",
      expectedOutput: "1"
    },
    {
      input: "2 2\n00\n00",
      expectedOutput: "0"
    },
    {
      input: "1 1\n1",
      expectedOutput: "1"
    },
    {
      input: "1 1\n0",
      expectedOutput: "0"
    }
  ],

  explanation:
    "Traverse the grid. Whenever an unvisited land cell ('1') is found, increase the island count and run DFS from that cell. Mark every connected land cell as visited by changing it to '0'. This prevents counting the same island again. Time complexity is O(rows * cols).",

  solution: {
    java: `class Solution {
    private void dfs(char[][] grid, int r, int c) {
        int rows = grid.length;
        int cols = grid[0].length;

        if (r < 0 || c < 0 || r >= rows || c >= cols ||
            grid[r][c] != '1') {
            return;
        }

        grid[r][c] = '0';

        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }

    public int numIslands(char[][] grid) {
        int count = 0;

        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }

        return count;
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

class Solution {
private:
    void dfs(vector<vector<char>>& grid, int r, int c) {
        int rows = grid.size();
        int cols = grid[0].size();

        if (r < 0 || c < 0 || r >= rows || c >= cols ||
            grid[r][c] != '1') {
            return;
        }

        grid[r][c] = '0';

        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }

public:
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;

        for (int i = 0; i < grid.size(); i++) {
            for (int j = 0; j < grid[0].size(); j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }

        return count;
    }
};`,
    python: `from typing import List

class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        rows = len(grid)
        cols = len(grid[0])

        def dfs(r, c):
            if (r < 0 or c < 0 or
                r >= rows or c >= cols or
                grid[r][c] != '1'):
                return

            grid[r][c] = '0'

            dfs(r + 1, c)
            dfs(r - 1, c)
            dfs(r, c + 1)
            dfs(r, c - 1)

        count = 0

        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1':
                    count += 1
                    dfs(r, c)

        return count`
  }
},

 
{
  title: "Coin Change",
  slug: "coin-change",
  difficulty: "Medium",
  topics: ["Array", "Dynamic Programming", "Breadth-First Search"],

  description:
    "You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins needed to make up that amount. If that amount cannot be made up by any combination of the coins, return -1. You may use each coin an unlimited number of times.",

  examples: [
    {
      input: "coins = [1,2,5], amount = 11",
      output: "3",
      explanation: "11 = 5 + 5 + 1."
    },
    {
      input: "coins = [2], amount = 3",
      output: "-1",
      explanation: "It is impossible to make amount 3."
    },
    {
      input: "coins = [1], amount = 0",
      output: "0",
      explanation: "No coins are needed to make amount 0."
    }
  ],

  constraints: [
    "1 <= coins.length <= 12",
    "1 <= coins[i] <= 2^31 - 1",
    "0 <= amount <= 10^4",
    "All coin denominations are unique."
  ],

  hints: [
    "Use dynamic programming.",
    "Let dp[i] represent the minimum coins needed to make amount i.",
    "For every amount, try using each available coin."
  ],

  starterCode: {
    java: `class Solution {
    public int coinChange(int[] coins, int amount) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        // Your code here
    }
};`,
    python: `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] coins = new int[n];

        for (int i = 0; i < n; i++) {
            coins[i] = sc.nextInt();
        }

        int amount = sc.nextInt();

        Solution solution = new Solution();
        System.out.println(solution.coinChange(coins, amount));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> coins(n);
    for (int i = 0; i < n; i++) {
        cin >> coins[i];
    }

    int amount;
    cin >> amount;

    Solution solution;
    cout << solution.coinChange(coins, amount) << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    coins = list(map(int, input().split()))
    amount = int(input())

    solution = Solution()
    print(solution.coinChange(coins, amount))`
  },

  testCases: [
    {
      input: "3\n1 2 5\n11",
      expectedOutput: "3",
      isHidden: false
    },
    {
      input: "1\n2\n3",
      expectedOutput: "-1",
      isHidden: false
    },
    {
      input: "1\n1\n0",
      expectedOutput: "0",
      isHidden: false
    },
    {
      input: "2\n1 3\n6",
      expectedOutput: "2",
      isHidden: true
    },
    {
      input: "3\n2 5 10\n27",
      expectedOutput: "4",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);

        dp[0] = 0;

        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (coin <= i) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }

        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;

        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (coin <= i) {
                    dp[i] = min(dp[i], dp[i - coin] + 1);
                }
            }
        }

        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
    python: `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [amount + 1] * (amount + 1)
        dp[0] = 0

        for i in range(1, amount + 1):
            for coin in coins:
                if coin <= i:
                    dp[i] = min(dp[i], dp[i - coin] + 1)

        return dp[amount] if dp[amount] <= amount else -1`
  },

  explanation:
    "We use bottom-up dynamic programming. Create a dp array where dp[i] stores the minimum number of coins required to make amount i. Initialize every value to amount + 1, representing an unreachable amount, and set dp[0] = 0. For every amount from 1 to the target, try each coin that does not exceed the current amount. Update dp[i] using dp[i - coin] + 1. Finally, return -1 if the target remains unreachable; otherwise return dp[amount]. Time Complexity: O(amount * coins.length). Space Complexity: O(amount)."
},

 
{
  title: "Jump Game",
  slug: "jump-game",
  difficulty: "Medium",
  topics: ["Array", "Dynamic Programming", "Greedy"],

  description:
    "You are given an integer array nums. You are initially positioned at the first index. Each element represents the maximum jump length from that position. Return true if you can reach the last index, otherwise return false.",

  examples: [
    {
      input: "nums = [2,3,1,1,4]",
      output: "true",
      explanation: "Jump 1 step from index 0 to 1, then 3 steps to the last index."
    },
    {
      input: "nums = [3,2,1,0,4]",
      output: "false",
      explanation: "You will always reach index 3, where the jump length is zero."
    }
  ],

  constraints: [
    "1 <= nums.length <= 10^4",
    "0 <= nums[i] <= 10^5"
  ],

  hints: [
    "Track the farthest index you can reach.",
    "If the current index is beyond the farthest reachable index, you cannot proceed.",
    "Return true when the farthest reachable index reaches the last index."
  ],

  starterCode: {
    java: `class Solution {
    public boolean canJump(int[] nums) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        // Your code here
    }
};`,
    python: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        Solution solution = new Solution();
        System.out.println(solution.canJump(nums));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);
    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    Solution solution;
    cout << (solution.canJump(nums) ? "true" : "false") << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))

    solution = Solution()
    print(str(solution.canJump(nums)).lower())`
  },

  testCases: [
    {
      input: "5\n2 3 1 1 4",
      expectedOutput: "true",
      isHidden: false
    },
    {
      input: "5\n3 2 1 0 4",
      expectedOutput: "false",
      isHidden: false
    },
    {
      input: "1\n0",
      expectedOutput: "true",
      isHidden: false
    },
    {
      input: "4\n2 0 0 0",
      expectedOutput: "false",
      isHidden: true
    },
    {
      input: "5\n1 1 1 1 1",
      expectedOutput: "true",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public boolean canJump(int[] nums) {
        int farthest = 0;

        for (int i = 0; i < nums.length; i++) {
            if (i > farthest) {
                return false;
            }

            farthest = Math.max(farthest, i + nums[i]);

            if (farthest >= nums.length - 1) {
                return true;
            }
        }

        return true;
    }
}`,
    cpp: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int farthest = 0;

        for (int i = 0; i < nums.size(); i++) {
            if (i > farthest) {
                return false;
            }

            farthest = max(farthest, i + nums[i]);

            if (farthest >= nums.size() - 1) {
                return true;
            }
        }

        return true;
    }
};`,
    python: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        farthest = 0

        for i in range(len(nums)):
            if i > farthest:
                return False

            farthest = max(farthest, i + nums[i])

            if farthest >= len(nums) - 1:
                return True

        return True`
  },

  explanation:
    "Use a greedy approach. Maintain farthest, the maximum index reachable so far. Iterate through the array. If the current index is greater than farthest, that position cannot be reached, so return false. Otherwise, update farthest using the current index and its jump length. If farthest reaches or exceeds the last index, return true. Time Complexity: O(n). Space Complexity: O(1)."
},

  
{
  title: "Merge Intervals",
  slug: "merge-intervals",
  difficulty: "Medium",
  topics: ["Array", "Sorting"],

  description:
    "Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the intervals in the input.",

  examples: [
    {
      input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      output: "[[1,6],[8,10],[15,18]]",
      explanation: "Intervals [1,3] and [2,6] overlap, so they merge into [1,6]."
    },
    {
      input: "intervals = [[1,4],[4,5]]",
      output: "[[1,5]]",
      explanation: "Intervals touching at endpoint 4 are overlapping."
    }
  ],

  constraints: [
    "1 <= intervals.length <= 10^4",
    "intervals[i].length == 2",
    "0 <= start <= end <= 10^4"
  ],

  hints: [
    "Sort intervals by their starting points.",
    "Compare each interval with the last merged interval.",
    "If they overlap, extend the ending point."
  ],

  starterCode: {
    java: `class Solution {
    public int[][] merge(int[][] intervals) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        // Your code here
    }
};`,
    python: `class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[][] intervals = new int[n][2];

        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();
            intervals[i][1] = sc.nextInt();
        }

        Solution solution = new Solution();
        int[][] result = solution.merge(intervals);

        System.out.print("[");
        for (int i = 0; i < result.length; i++) {
            if (i > 0) System.out.print(",");
            System.out.print("[" + result[i][0] + "," + result[i][1] + "]");
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<vector<int>> intervals(n, vector<int>(2));

    for (int i = 0; i < n; i++) {
        cin >> intervals[i][0] >> intervals[i][1];
    }

    Solution solution;
    vector<vector<int>> result = solution.merge(intervals);

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i > 0) cout << ",";
        cout << "[" << result[i][0] << "," << result[i][1] << "]";
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import List
import json
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    intervals = [list(map(int, input().split())) for _ in range(n)]

    solution = Solution()
    print(json.dumps(solution.merge(intervals), separators=(",", ":")))`
  },

  testCases: [
    {
      input: "4\n1 3\n2 6\n8 10\n15 18",
      expectedOutput: "[[1,6],[8,10],[15,18]]",
      isHidden: false
    },
    {
      input: "2\n1 4\n4 5",
      expectedOutput: "[[1,5]]",
      isHidden: false
    },
    {
      input: "1\n1 2",
      expectedOutput: "[[1,2]]",
      isHidden: true
    },
    {
      input: "4\n1 4\n0 2\n3 5\n8 9",
      expectedOutput: "[[0,5],[8,9]]",
      isHidden: true
    },
    {
      input: "3\n1 10\n2 3\n4 8",
      expectedOutput: "[[1,10]]",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> result = new ArrayList<>();

        for (int[] interval : intervals) {
            if (result.isEmpty() ||
                result.get(result.size() - 1)[1] < interval[0]) {
                result.add(new int[]{interval[0], interval[1]});
            } else {
                result.get(result.size() - 1)[1] =
                    Math.max(result.get(result.size() - 1)[1], interval[1]);
            }
        }

        return result.toArray(new int[result.size()][]);
    }
}`,
    cpp: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());

        vector<vector<int>> result;

        for (auto& interval : intervals) {
            if (result.empty() ||
                result.back()[1] < interval[0]) {
                result.push_back(interval);
            } else {
                result.back()[1] = max(result.back()[1], interval[1]);
            }
        }

        return result;
    }
};`,
    python: `class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])

        result = []

        for start, end in intervals:
            if not result or result[-1][1] < start:
                result.append([start, end])
            else:
                result[-1][1] = max(result[-1][1], end)

        return result`
  },

  explanation:
    "First, sort all intervals by their starting point. Maintain a result list containing merged intervals. For every interval, compare its starting point with the ending point of the last interval in the result. If they do not overlap, add the interval. Otherwise, update the previous interval's ending point to the maximum of both ending points. Time Complexity: O(n log n) due to sorting. Space Complexity: O(n) for the result."
},

  
{
  title: "Set Matrix Zeroes",
  slug: "set-matrix-zeroes",
  difficulty: "Medium",
  topics: ["Array", "Hash Table", "Matrix"],

  description:
    "Given an m x n integer matrix, if an element is 0, set its entire row and column to 0. You must do it in place.",

  examples: [
    {
      input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
      output: "[[1,0,1],[0,0,0],[1,0,1]]",
      explanation: "The zero in the middle sets its entire row and column to zero."
    },
    {
      input: "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
      output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
      explanation: "The first row and first and fourth columns become zero."
    }
  ],

  constraints: [
    "1 <= m, n <= 200",
    "-2^31 <= matrix[i][j] <= 2^31 - 1"
  ],

  hints: [
    "Use the first row and first column to store zero markers.",
    "Remember separately whether the first row and first column originally contain zero.",
    "Update the remaining cells using the markers."
  ],

  starterCode: {
    java: `class Solution {
    public void setZeroes(int[][] matrix) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        // Your code here
    }
};`,
    python: `class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int m = sc.nextInt();
        int n = sc.nextInt();

        int[][] matrix = new int[m][n];

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        Solution solution = new Solution();
        solution.setZeroes(matrix);

        System.out.print("[");
        for (int i = 0; i < m; i++) {
            if (i > 0) System.out.print(",");
            System.out.print("[");
            for (int j = 0; j < n; j++) {
                if (j > 0) System.out.print(",");
                System.out.print(matrix[i][j]);
            }
            System.out.print("]");
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int m, n;
    cin >> m >> n;

    vector<vector<int>> matrix(m, vector<int>(n));

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            cin >> matrix[i][j];
        }
    }

    Solution solution;
    solution.setZeroes(matrix);

    cout << "[";
    for (int i = 0; i < m; i++) {
        if (i > 0) cout << ",";
        cout << "[";
        for (int j = 0; j < n; j++) {
            if (j > 0) cout << ",";
            cout << matrix[i][j];
        }
        cout << "]";
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import List
import json
{{USER_CODE}}

if __name__ == "__main__":
    m, n = map(int, input().split())
    matrix = [list(map(int, input().split())) for _ in range(m)]

    solution = Solution()
    solution.setZeroes(matrix)

    print(json.dumps(matrix, separators=(",", ":")))`
  },

  testCases: [
    {
      input: "3 3\n1 1 1\n1 0 1\n1 1 1",
      expectedOutput: "[[1,0,1],[0,0,0],[1,0,1]]",
      isHidden: false
    },
    {
      input: "3 4\n0 1 2 0\n3 4 5 2\n1 3 1 5",
      expectedOutput: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
      isHidden: false
    },
    {
      input: "1 3\n1 0 3",
      expectedOutput: "[[0,0,0]]",
      isHidden: true
    },
    {
      input: "2 2\n1 2\n3 4",
      expectedOutput: "[[1,2],[3,4]]",
      isHidden: true
    },
    {
      input: "3 3\n1 2 3\n4 0 6\n7 8 9",
      expectedOutput: "[[1,0,3],[0,0,0],[7,0,9]]",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length;
        int n = matrix[0].length;

        boolean firstRowZero = false;
        boolean firstColZero = false;

        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) {
                firstRowZero = true;
                break;
            }
        }

        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) {
                firstColZero = true;
                break;
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        if (firstRowZero) {
            Arrays.fill(matrix[0], 0);
        }

        if (firstColZero) {
            for (int i = 0; i < m; i++) {
                matrix[i][0] = 0;
            }
        }
    }
}`,
    cpp: `class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        int m = matrix.size();
        int n = matrix[0].size();

        bool firstRowZero = false;
        bool firstColZero = false;

        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) {
                firstRowZero = true;
                break;
            }
        }

        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) {
                firstColZero = true;
                break;
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        if (firstRowZero) {
            fill(matrix[0].begin(), matrix[0].end(), 0);
        }

        if (firstColZero) {
            for (int i = 0; i < m; i++) {
                matrix[i][0] = 0;
            }
        }
    }
};`,
    python: `class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        m, n = len(matrix), len(matrix[0])

        first_row_zero = any(matrix[0][j] == 0 for j in range(n))
        first_col_zero = any(matrix[i][0] == 0 for i in range(m))

        for i in range(1, m):
            for j in range(1, n):
                if matrix[i][j] == 0:
                    matrix[i][0] = 0
                    matrix[0][j] = 0

        for i in range(1, m):
            for j in range(1, n):
                if matrix[i][0] == 0 or matrix[0][j] == 0:
                    matrix[i][j] = 0

        if first_row_zero:
            for j in range(n):
                matrix[0][j] = 0

        if first_col_zero:
            for i in range(m):
                matrix[i][0] = 0`
  },

  explanation:
    "The first row and first column are used as marker storage. First, record whether either originally contains a zero. Then scan the remaining cells: whenever a zero is found, mark its row in the first column and its column in the first row. Scan again and set cells to zero wherever their row or column has a marker. Finally, clear the first row or column if originally required. Time Complexity: O(m*n). Extra Space Complexity: O(1)."
},

  
{
  title: "Rotate Image",
  slug: "rotate-image",
  difficulty: "Medium",
  topics: ["Array", "Math", "Matrix"],

  description:
    "You are given an n x n 2D matrix representing an image. Rotate the image 90 degrees clockwise. You must rotate the image in place, meaning you must modify the input matrix directly.",

  examples: [
    {
      input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
      output: "[[7,4,1],[8,5,2],[9,6,3]]",
      explanation: "The matrix is rotated 90 degrees clockwise."
    },
    {
      input: "matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
      output: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]",
      explanation: "Each column becomes a row in reverse order."
    }
  ],

  constraints: [
    "n == matrix.length == matrix[i].length",
    "1 <= n <= 20",
    "-1000 <= matrix[i][j] <= 1000"
  ],

  hints: [
    "Transpose the matrix.",
    "Reverse every row after transposing.",
    "This performs a clockwise rotation in place."
  ],

  starterCode: {
    java: `class Solution {
    public void rotate(int[][] matrix) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        // Your code here
    }
};`,
    python: `class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[][] matrix = new int[n][n];

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        Solution solution = new Solution();
        solution.rotate(matrix);

        System.out.print("[");
        for (int i = 0; i < n; i++) {
            if (i > 0) System.out.print(",");
            System.out.print("[");
            for (int j = 0; j < n; j++) {
                if (j > 0) System.out.print(",");
                System.out.print(matrix[i][j]);
            }
            System.out.print("]");
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<vector<int>> matrix(n, vector<int>(n));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cin >> matrix[i][j];
        }
    }

    Solution solution;
    solution.rotate(matrix);

    cout << "[";
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ",";
        cout << "[";
        for (int j = 0; j < n; j++) {
            if (j > 0) cout << ",";
            cout << matrix[i][j];
        }
        cout << "]";
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import List
import json
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    matrix = [list(map(int, input().split())) for _ in range(n)]

    solution = Solution()
    solution.rotate(matrix)

    print(json.dumps(matrix, separators=(",", ":")))`
  },

  testCases: [
    {
      input: "3\n1 2 3\n4 5 6\n7 8 9",
      expectedOutput: "[[7,4,1],[8,5,2],[9,6,3]]",
      isHidden: false
    },
    {
      input: "4\n5 1 9 11\n2 4 8 10\n13 3 6 7\n15 14 12 16",
      expectedOutput: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]",
      isHidden: false
    },
    {
      input: "1\n5",
      expectedOutput: "[[5]]",
      isHidden: true
    },
    {
      input: "2\n1 2\n3 4",
      expectedOutput: "[[3,1],[4,2]]",
      isHidden: true
    },
    {
      input: "3\n0 0 1\n1 1 1\n0 0 0",
      expectedOutput: "[[0,1,0],[0,1,0],[0,1,0]]",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;

        // Transpose the matrix
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }

        // Reverse every row
        for (int i = 0; i < n; i++) {
            int left = 0;
            int right = n - 1;

            while (left < right) {
                int temp = matrix[i][left];
                matrix[i][left] = matrix[i][right];
                matrix[i][right] = temp;

                left++;
                right--;
            }
        }
    }
}`,
    cpp: `class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size();

        // Transpose the matrix
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                swap(matrix[i][j], matrix[j][i]);
            }
        }

        // Reverse every row
        for (int i = 0; i < n; i++) {
            reverse(matrix[i].begin(), matrix[i].end());
        }
    }
};`,
    python: `class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)

        # Transpose the matrix
        for i in range(n):
            for j in range(i + 1, n):
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]

        # Reverse every row
        for row in matrix:
            row.reverse()`
  },

  explanation:
    "A clockwise 90-degree rotation can be performed in two steps. First, transpose the matrix by swapping matrix[i][j] with matrix[j][i]. Then reverse every row. The operation modifies the original matrix without creating another matrix. Time Complexity: O(n^2). Extra Space Complexity: O(1)."
},

  
{
  title: "Find Minimum in Rotated Sorted Array",
  slug: "find-minimum-in-rotated-sorted-array",
  difficulty: "Medium",
  topics: ["Array", "Binary Search"],

  description:
    "Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the rotated sorted array nums with unique elements, return the minimum element. You must write an algorithm with O(log n) runtime complexity.",

  examples: [
    {
      input: "nums = [3,4,5,1,2]",
      output: "1",
      explanation: "The original array was [1,2,3,4,5] and was rotated."
    },
    {
      input: "nums = [4,5,6,7,0,1,2]",
      output: "0",
      explanation: "The minimum element is 0."
    },
    {
      input: "nums = [11,13,15,17]",
      output: "11",
      explanation: "The array is not rotated."
    }
  ],

  constraints: [
    "n == nums.length",
    "1 <= n <= 5000",
    "-5000 <= nums[i] <= 5000",
    "All integers are unique.",
    "nums is sorted and rotated between 1 and n times."
  ],

  hints: [
    "Use binary search instead of scanning the array.",
    "Compare the middle element with the rightmost element.",
    "If the middle element is greater, the minimum is to its right."
  ],

  starterCode: {
    java: `class Solution {
    public int findMin(int[] nums) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        // Your code here
    }
};`,
    python: `class Solution:
    def findMin(self, nums: List[int]) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        Solution solution = new Solution();
        System.out.println(solution.findMin(nums));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);
    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    Solution solution;
    cout << solution.findMin(nums) << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))

    solution = Solution()
    print(solution.findMin(nums))`
  },

  testCases: [
    {
      input: "5\n3 4 5 1 2",
      expectedOutput: "1",
      isHidden: false
    },
    {
      input: "7\n4 5 6 7 0 1 2",
      expectedOutput: "0",
      isHidden: false
    },
    {
      input: "4\n11 13 15 17",
      expectedOutput: "11",
      isHidden: false
    },
    {
      input: "1\n5",
      expectedOutput: "5",
      isHidden: true
    },
    {
      input: "6\n6 7 8 1 2 3",
      expectedOutput: "1",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int findMin(int[] nums) {
        int left = 0;
        int right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        return nums[left];
    }
}`,
    cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        int left = 0;
        int right = nums.size() - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        return nums[left];
    }
};`,
    python: `class Solution:
    def findMin(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1

        while left < right:
            mid = left + (right - left) // 2

            if nums[mid] > nums[right]:
                left = mid + 1
            else:
                right = mid

        return nums[left]`
  },

  explanation:
    "Use binary search to find the minimum element. Compare the middle element with the rightmost element. If nums[mid] is greater than nums[right], the minimum must be in the right half, so move left to mid + 1. Otherwise, the minimum is at mid or somewhere in the left half, so move right to mid. Continue until left equals right. Time Complexity: O(log n). Space Complexity: O(1)."
},

 
{
  title: "Combination Sum",
  slug: "combination-sum",
  difficulty: "Medium",
  topics: ["Array", "Backtracking"],

  description:
    "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may choose the same number unlimited times. Combinations may be returned in any order.",

  examples: [
    {
      input: "candidates = [2,3,6,7], target = 7",
      output: "[[2,2,3],[7]]",
      explanation: "2 + 2 + 3 = 7 and 7 = 7."
    },
    {
      input: "candidates = [2,3,5], target = 8",
      output: "[[2,2,2,2],[2,3,3],[3,5]]",
      explanation: "These are all unique combinations that sum to 8."
    },
    {
      input: "candidates = [2], target = 1",
      output: "[]",
      explanation: "No combination can make the target."
    }
  ],

  constraints: [
    "1 <= candidates.length <= 30",
    "2 <= candidates[i] <= 40",
    "All elements of candidates are distinct.",
    "1 <= target <= 40"
  ],

  hints: [
    "Use backtracking to explore possible combinations.",
    "Sort the candidates to make pruning easier.",
    "Pass the current index again when reusing the same candidate."
  ],

  starterCode: {
    java: `class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        // Your code here
    }
};`,
    python: `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] candidates = new int[n];

        for (int i = 0; i < n; i++) {
            candidates[i] = sc.nextInt();
        }

        int target = sc.nextInt();

        Solution solution = new Solution();
        List<List<Integer>> result = solution.combinationSum(candidates, target);

        for (List<Integer> combination : result) {
            Collections.sort(combination);
        }

        result.sort((a, b) -> {
            int limit = Math.min(a.size(), b.size());
            for (int i = 0; i < limit; i++) {
                int cmp = Integer.compare(a.get(i), b.get(i));
                if (cmp != 0) return cmp;
            }
            return Integer.compare(a.size(), b.size());
        });

        System.out.print("[");
        for (int i = 0; i < result.size(); i++) {
            if (i > 0) System.out.print(",");
            System.out.print(result.get(i).toString());
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> candidates(n);
    for (int i = 0; i < n; i++) {
        cin >> candidates[i];
    }

    int target;
    cin >> target;

    Solution solution;
    vector<vector<int>> result = solution.combinationSum(candidates, target);

    for (auto& combination : result) {
        sort(combination.begin(), combination.end());
    }

    sort(result.begin(), result.end());

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i > 0) cout << ",";
        cout << "[";
        for (int j = 0; j < result[i].size(); j++) {
            if (j > 0) cout << ",";
            cout << result[i][j];
        }
        cout << "]";
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import List
import json
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    candidates = list(map(int, input().split()))
    target = int(input())

    solution = Solution()
    result = solution.combinationSum(candidates, target)

    result = [sorted(combination) for combination in result]
    result.sort()

    print(json.dumps(result, separators=(",", ":")))`
  },

  testCases: [
    {
      input: "4\n2 3 6 7\n7",
      expectedOutput: "[[2,2,3],[7]]",
      isHidden: false
    },
    {
      input: "3\n2 3 5\n8",
      expectedOutput: "[[2,2,2,2],[2,3,3],[3,5]]",
      isHidden: false
    },
    {
      input: "1\n2\n1",
      expectedOutput: "[]",
      isHidden: false
    },
    {
      input: "2\n2 3\n6",
      expectedOutput: "[[2,2,2],[3,3]]",
      isHidden: true
    },
    {
      input: "3\n3 4 5\n10",
      expectedOutput: "[[3,3,4],[5,5]]",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates);

        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);

        return result;
    }

    private void backtrack(
        int[] candidates,
        int remaining,
        int start,
        List<Integer> current,
        List<List<Integer>> result
    ) {
        if (remaining == 0) {
            result.add(new ArrayList<>(current));
            return;
        }

        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > remaining) {
                break;
            }

            current.add(candidates[i]);

            backtrack(
                candidates,
                remaining - candidates[i],
                i,
                current,
                result
            );

            current.remove(current.size() - 1);
        }
    }
}`,
    cpp: `class Solution {
private:
    void backtrack(
        vector<int>& candidates,
        int remaining,
        int start,
        vector<int>& current,
        vector<vector<int>>& result
    ) {
        if (remaining == 0) {
            result.push_back(current);
            return;
        }

        for (int i = start; i < candidates.size(); i++) {
            if (candidates[i] > remaining) {
                break;
            }

            current.push_back(candidates[i]);

            backtrack(
                candidates,
                remaining - candidates[i],
                i,
                current,
                result
            );

            current.pop_back();
        }
    }

public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());

        vector<vector<int>> result;
        vector<int> current;

        backtrack(candidates, target, 0, current, result);

        return result;
    }
};`,
    python: `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()
        result = []

        def backtrack(start, remaining, current):
            if remaining == 0:
                result.append(current[:])
                return

            for i in range(start, len(candidates)):
                if candidates[i] > remaining:
                    break

                current.append(candidates[i])

                backtrack(
                    i,
                    remaining - candidates[i],
                    current
                )

                current.pop()

        backtrack(0, target, [])
        return result`
  },

  explanation:
    "Use backtracking to generate combinations. Sort candidates first. At each step, try candidates from the current starting index. If a candidate exceeds the remaining target, stop exploring larger candidates. Otherwise, add it to the current combination and recursively search for the remaining sum. Pass the same index to allow unlimited reuse. When the remaining target becomes zero, save a copy of the combination. Time Complexity: O(N^(T/M + 1)) in the worst case, where N is the number of candidates, T is the target and M is the smallest candidate. Space Complexity: O(T/M) recursion depth, excluding the output."
},

  
{
  title: "Permutations",
  slug: "permutations",
  difficulty: "Medium",
  topics: ["Array", "Backtracking"],

  description:
    "Given an array nums of distinct integers, return all possible permutations. You can return the answer in any order.",

  examples: [
    {
      input: "nums = [1,2,3]",
      output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      explanation: "There are six possible permutations."
    },
    {
      input: "nums = [0,1]",
      output: "[[0,1],[1,0]]",
      explanation: "There are two possible permutations."
    },
    {
      input: "nums = [1]",
      output: "[[1]]",
      explanation: "A single element has one permutation."
    }
  ],

  constraints: [
    "1 <= nums.length <= 6",
    "-10 <= nums[i] <= 10",
    "All integers in nums are unique."
  ],

  hints: [
    "Use backtracking to build permutations.",
    "Track which elements have already been used.",
    "When the current permutation has n elements, save it."
  ],

  starterCode: {
    java: `class Solution {
    public List<List<Integer>> permute(int[] nums) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        // Your code here
    }
};`,
    python: `class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        Solution solution = new Solution();
        List<List<Integer>> result = solution.permute(nums);

        for (List<Integer> permutation : result) {
            // Keep the order returned by the solution.
        }

        result.sort((a, b) -> {
            for (int i = 0; i < Math.min(a.size(), b.size()); i++) {
                int cmp = Integer.compare(a.get(i), b.get(i));
                if (cmp != 0) return cmp;
            }
            return Integer.compare(a.size(), b.size());
        });

        System.out.print("[");
        for (int i = 0; i < result.size(); i++) {
            if (i > 0) System.out.print(",");
            System.out.print(result.get(i).toString());
        }
        System.out.println("]");
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> nums(n);
    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    Solution solution;
    vector<vector<int>> result = solution.permute(nums);

    sort(result.begin(), result.end());

    cout << "[";
    for (int i = 0; i < result.size(); i++) {
        if (i > 0) cout << ",";
        cout << "[";
        for (int j = 0; j < result[i].size(); j++) {
            if (j > 0) cout << ",";
            cout << result[i][j];
        }
        cout << "]";
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import List
import json
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))

    solution = Solution()
    result = solution.permute(nums)

    result.sort()
    print(json.dumps(result, separators=(",", ":")))`
  },

  testCases: [
    {
      input: "3\n1 2 3",
      expectedOutput: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      isHidden: false
    },
    {
      input: "2\n0 1",
      expectedOutput: "[[0,1],[1,0]]",
      isHidden: false
    },
    {
      input: "1\n1",
      expectedOutput: "[[1]]",
      isHidden: false
    },
    {
      input: "3\n-1 0 1",
      expectedOutput: "[[-1,0,1],[-1,1,0],[0,-1,1],[0,1,-1],[1,-1,0],[1,0,-1]]",
      isHidden: true
    },
    {
      input: "3\n3 2 1",
      expectedOutput: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        boolean[] used = new boolean[nums.length];

        backtrack(nums, used, new ArrayList<>(), result);

        return result;
    }

    private void backtrack(
        int[] nums,
        boolean[] used,
        List<Integer> current,
        List<List<Integer>> result
    ) {
        if (current.size() == nums.length) {
            result.add(new ArrayList<>(current));
            return;
        }

        for (int i = 0; i < nums.length; i++) {
            if (used[i]) {
                continue;
            }

            used[i] = true;
            current.add(nums[i]);

            backtrack(nums, used, current, result);

            current.remove(current.size() - 1);
            used[i] = false;
        }
    }
}`,
    cpp: `class Solution {
private:
    void backtrack(
        vector<int>& nums,
        vector<bool>& used,
        vector<int>& current,
        vector<vector<int>>& result
    ) {
        if (current.size() == nums.size()) {
            result.push_back(current);
            return;
        }

        for (int i = 0; i < nums.size(); i++) {
            if (used[i]) {
                continue;
            }

            used[i] = true;
            current.push_back(nums[i]);

            backtrack(nums, used, current, result);

            current.pop_back();
            used[i] = false;
        }
    }

public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> current;
        vector<bool> used(nums.size(), false);

        backtrack(nums, used, current, result);

        return result;
    }
};`,
    python: `class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        result = []
        used = [False] * len(nums)

        def backtrack(current):
            if len(current) == len(nums):
                result.append(current[:])
                return

            for i in range(len(nums)):
                if used[i]:
                    continue

                used[i] = True
                current.append(nums[i])

                backtrack(current)

                current.pop()
                used[i] = False

        backtrack([])
        return result`
  },

  explanation:
    "Use backtracking with a used array to track which elements are already included in the current permutation. At each recursive call, try every unused element, mark it as used, and add it to the current list. Once the list contains all elements, save a copy. Then backtrack by removing the last element and marking it unused. Time Complexity: O(n * n!), because there are n! permutations and copying each one takes O(n). Space Complexity: O(n) auxiliary space, excluding the output."
},

 
{
  title: "Word Search",
  slug: "word-search",
  difficulty: "Medium",
  topics: ["Array", "Backtracking", "Matrix"],

  description:
    "Given an m x n grid of characters board and a string word, return true if the word exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same cell may not be used more than once.",

  examples: [
    {
      input: "board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = ABCCED",
      output: "true",
      explanation: "The word can be formed by following adjacent cells."
    },
    {
      input: "board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = SEE",
      output: "true",
      explanation: "The letters S, E and E are adjacent."
    },
    {
      input: "board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = ABCB",
      output: "false",
      explanation: "The same cell cannot be used more than once."
    }
  ],

  constraints: [
    "1 <= board.length <= 6",
    "1 <= board[i].length <= 6",
    "1 <= word.length <= 15",
    "board and word consist of English letters."
  ],

  hints: [
    "Try starting a search from every cell.",
    "Use DFS or backtracking to explore four directions.",
    "Temporarily mark a visited cell so it cannot be reused."
  ],

  starterCode: {
    java: `class Solution {
    public boolean exist(char[][] board, String word) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) {
        // Your code here
    }
};`,
    python: `class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int m = sc.nextInt();
        int n = sc.nextInt();

        char[][] board = new char[m][n];

        for (int i = 0; i < m; i++) {
            String row = sc.next();
            for (int j = 0; j < n; j++) {
                board[i][j] = row.charAt(j);
            }
        }

        String word = sc.next();

        Solution solution = new Solution();
        System.out.println(solution.exist(board, word));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int m, n;
    cin >> m >> n;

    vector<vector<char>> board(m, vector<char>(n));

    for (int i = 0; i < m; i++) {
        string row;
        cin >> row;

        for (int j = 0; j < n; j++) {
            board[i][j] = row[j];
        }
    }

    string word;
    cin >> word;

    Solution solution;
    cout << (solution.exist(board, word) ? "true" : "false") << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    m, n = map(int, input().split())
    board = [list(input().strip()) for _ in range(m)]
    word = input().strip()

    solution = Solution()
    print(str(solution.exist(board, word)).lower())`
  },

  testCases: [
    {
      input: "3 4\nABCE\nSFCS\nADEE\nABCCED",
      expectedOutput: "true",
      isHidden: false
    },
    {
      input: "3 4\nABCE\nSFCS\nADEE\nSEE",
      expectedOutput: "true",
      isHidden: false
    },
    {
      input: "3 4\nABCE\nSFCS\nADEE\nABCB",
      expectedOutput: "false",
      isHidden: false
    },
    {
      input: "1 1\nA\nA",
      expectedOutput: "true",
      isHidden: true
    },
    {
      input: "2 2\nAB\nCD\nACDB",
      expectedOutput: "true",
      isHidden: true
    },
    {
      input: "2 2\nAB\nCD\nAAAA",
      expectedOutput: "false",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public boolean exist(char[][] board, String word) {
        int m = board.length;
        int n = board[0].length;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (dfs(board, word, i, j, 0)) {
                    return true;
                }
            }
        }

        return false;
    }

    private boolean dfs(
        char[][] board,
        String word,
        int r,
        int c,
        int index
    ) {
        if (index == word.length()) {
            return true;
        }

        if (r < 0 || c < 0 ||
            r >= board.length || c >= board[0].length ||
            board[r][c] != word.charAt(index)) {
            return false;
        }

        char original = board[r][c];
        board[r][c] = '#';

        boolean found =
            dfs(board, word, r + 1, c, index + 1) ||
            dfs(board, word, r - 1, c, index + 1) ||
            dfs(board, word, r, c + 1, index + 1) ||
            dfs(board, word, r, c - 1, index + 1);

        board[r][c] = original;

        return found;
    }
}`,
    cpp: `class Solution {
private:
    bool dfs(
        vector<vector<char>>& board,
        string& word,
        int r,
        int c,
        int index
    ) {
        if (index == word.size()) {
            return true;
        }

        if (r < 0 || c < 0 ||
            r >= board.size() || c >= board[0].size() ||
            board[r][c] != word[index]) {
            return false;
        }

        char original = board[r][c];
        board[r][c] = '#';

        bool found =
            dfs(board, word, r + 1, c, index + 1) ||
            dfs(board, word, r - 1, c, index + 1) ||
            dfs(board, word, r, c + 1, index + 1) ||
            dfs(board, word, r, c - 1, index + 1);

        board[r][c] = original;

        return found;
    }

public:
    bool exist(vector<vector<char>>& board, string word) {
        for (int i = 0; i < board.size(); i++) {
            for (int j = 0; j < board[0].size(); j++) {
                if (dfs(board, word, i, j, 0)) {
                    return true;
                }
            }
        }

        return false;
    }
};`,
    python: `class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        m, n = len(board), len(board[0])

        def dfs(r, c, index):
            if index == len(word):
                return True

            if (r < 0 or c < 0 or r >= m or c >= n
                    or board[r][c] != word[index]):
                return False

            original = board[r][c]
            board[r][c] = "#"

            found = (
                dfs(r + 1, c, index + 1) or
                dfs(r - 1, c, index + 1) or
                dfs(r, c + 1, index + 1) or
                dfs(r, c - 1, index + 1)
            )

            board[r][c] = original
            return found

        for i in range(m):
            for j in range(n):
                if dfs(i, j, 0):
                    return True

        return False`
  },

  explanation:
    "Use DFS with backtracking. Start from every cell that matches the first character of the word. Explore its four neighboring cells for the next character. Temporarily mark each visited cell so it cannot be reused in the current path. Restore the original character after exploring so other paths can use it. Return true when every character has been matched. Time Complexity: O(m*n*4^L) as a loose upper bound, where L is the word length. Space Complexity: O(L) for the recursion stack."
},

 
{
  title: "Decode Ways",
  slug: "decode-ways",
  difficulty: "Medium",
  topics: ["String", "Dynamic Programming"],

  description:
    "A message containing letters from A-Z can be encoded into numbers using A=1, B=2, ..., Z=26. Given a string s containing only digits, return the number of ways to decode it. A decoding is invalid if it contains a leading zero or an invalid two-digit number.",

  examples: [
    {
      input: 's = "12"',
      output: "2",
      explanation: '"12" can be decoded as AB (1,2) or L (12).'
    },
    {
      input: 's = "226"',
      output: "3",
      explanation: '"226" can be decoded as BZ, VF, or BBF.'
    },
    {
      input: 's = "06"',
      output: "0",
      explanation: "A number starting with zero cannot be decoded."
    }
  ],

  constraints: [
    "1 <= s.length <= 100",
    "s contains only digits."
  ],

  hints: [
    "Use dynamic programming.",
    "A single digit can be decoded only when it is not zero.",
    "Two consecutive digits can be decoded together only when their value is between 10 and 26."
  ],

  starterCode: {
    java: `class Solution {
    public int numDecodings(String s) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int numDecodings(string s) {
        // Your code here
    }
};`,
    python: `class Solution:
    def numDecodings(self, s: str) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();

        Solution solution = new Solution();
        System.out.println(solution.numDecodings(s));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    string s;
    cin >> s;

    Solution solution;
    cout << solution.numDecodings(s) << endl;

    return 0;
}`,
    python: `{{USER_CODE}}

if __name__ == "__main__":
    s = input().strip()

    solution = Solution()
    print(solution.numDecodings(s))`
  },

  testCases: [
    {
      input: "12",
      expectedOutput: "2",
      isHidden: false
    },
    {
      input: "226",
      expectedOutput: "3",
      isHidden: false
    },
    {
      input: "06",
      expectedOutput: "0",
      isHidden: false
    },
    {
      input: "10",
      expectedOutput: "1",
      isHidden: true
    },
    {
      input: "27",
      expectedOutput: "1",
      isHidden: true
    },
    {
      input: "11106",
      expectedOutput: "2",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int numDecodings(String s) {
        int n = s.length();

        int[] dp = new int[n + 1];
        dp[0] = 1;

        dp[1] = s.charAt(0) == '0' ? 0 : 1;

        for (int i = 2; i <= n; i++) {
            char current = s.charAt(i - 1);
            char previous = s.charAt(i - 2);

            if (current != '0') {
                dp[i] += dp[i - 1];
            }

            int twoDigit = (previous - '0') * 10 + (current - '0');

            if (twoDigit >= 10 && twoDigit <= 26) {
                dp[i] += dp[i - 2];
            }
        }

        return dp[n];
    }
}`,
    cpp: `class Solution {
public:
    int numDecodings(string s) {
        int n = s.size();

        vector<int> dp(n + 1, 0);
        dp[0] = 1;
        dp[1] = (s[0] == '0') ? 0 : 1;

        for (int i = 2; i <= n; i++) {
            char current = s[i - 1];
            char previous = s[i - 2];

            if (current != '0') {
                dp[i] += dp[i - 1];
            }

            int twoDigit =
                (previous - '0') * 10 + (current - '0');

            if (twoDigit >= 10 && twoDigit <= 26) {
                dp[i] += dp[i - 2];
            }
        }

        return dp[n];
    }
};`,
    python: `class Solution:
    def numDecodings(self, s: str) -> int:
        n = len(s)

        dp = [0] * (n + 1)
        dp[0] = 1
        dp[1] = 0 if s[0] == "0" else 1

        for i in range(2, n + 1):
            current = s[i - 1]
            previous = s[i - 2]

            if current != "0":
                dp[i] += dp[i - 1]

            two_digit = int(previous + current)

            if 10 <= two_digit <= 26:
                dp[i] += dp[i - 2]

        return dp[n]`
  },

  explanation:
    "Use dynamic programming where dp[i] represents the number of ways to decode the first i characters. Initialize dp[0] = 1 for the empty prefix. A non-zero current digit contributes dp[i-1]. If the previous and current digits form a number between 10 and 26, they contribute dp[i-2]. A zero cannot be decoded alone. The final answer is dp[n]. Time Complexity: O(n). Space Complexity: O(n)."
},


{
  title: "Unique Paths",
  slug: "unique-paths",
  difficulty: "Medium",
  topics: ["Math", "Dynamic Programming", "Combinatorics"],

  description:
    "There is a robot on an m x n grid. The robot starts at the top-left corner and wants to reach the bottom-right corner. The robot can only move either down or right at any point in time. Return the number of possible unique paths.",

  examples: [
    {
      input: "m = 3, n = 7",
      output: "28",
      explanation: "There are 28 possible paths."
    },
    {
      input: "m = 3, n = 2",
      output: "3",
      explanation: "The robot can move right and down in three different ways."
    }
  ],

  constraints: [
    "1 <= m, n <= 100",
    "The answer is guaranteed to be less than or equal to 2 * 10^9."
  ],

  hints: [
    "Think about the number of ways to reach each cell.",
    "The first row and first column have only one possible path.",
    "For every other cell, add the paths from above and from the left."
  ],

  starterCode: {
    java: `class Solution {
    public int uniquePaths(int m, int n) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int uniquePaths(int m, int n) {
        // Your code here
    }
};`,
    python: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int m = sc.nextInt();
        int n = sc.nextInt();

        Solution solution = new Solution();
        System.out.println(solution.uniquePaths(m, n));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int m, n;
    cin >> m >> n;

    Solution solution;
    cout << solution.uniquePaths(m, n) << endl;

    return 0;
}`,
    python: `{{USER_CODE}}

if __name__ == "__main__":
    m, n = map(int, input().split())

    solution = Solution()
    print(solution.uniquePaths(m, n))`
  },

  testCases: [
    {
      input: "3 7",
      expectedOutput: "28",
      isHidden: false
    },
    {
      input: "3 2",
      expectedOutput: "3",
      isHidden: false
    },
    {
      input: "1 1",
      expectedOutput: "1",
      isHidden: false
    },
    {
      input: "10 10",
      expectedOutput: "48620",
      isHidden: true
    },
    {
      input: "23 12",
      expectedOutput: "193536720",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int uniquePaths(int m, int n) {
        int[][] dp = new int[m][n];

        for (int i = 0; i < m; i++) {
            dp[i][0] = 1;
        }

        for (int j = 0; j < n; j++) {
            dp[0][j] = 1;
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }

        return dp[m - 1][n - 1];
    }
}`,
    cpp: `class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<vector<int>> dp(m, vector<int>(n, 0));

        for (int i = 0; i < m; i++) {
            dp[i][0] = 1;
        }

        for (int j = 0; j < n; j++) {
            dp[0][j] = 1;
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }

        return dp[m - 1][n - 1];
    }
};`,
    python: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [[0] * n for _ in range(m)]

        for i in range(m):
            dp[i][0] = 1

        for j in range(n):
            dp[0][j] = 1

        for i in range(1, m):
            for j in range(1, n):
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1]

        return dp[m - 1][n - 1]`
  },

  explanation:
    "Use a 2D dynamic programming table. dp[i][j] stores the number of ways to reach cell (i,j). The first row and first column contain 1 because there is only one way to reach those cells. Every other cell can be reached from above or from the left, so dp[i][j] = dp[i-1][j] + dp[i][j-1]. Time Complexity: O(m*n). Space Complexity: O(m*n)."
},

];

export default mediumProblems;
