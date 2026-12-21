
const easyProblems = [
  // 1. TWO SUM
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    topics: ["Array", "HashMap"],
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "nums[0] + nums[1] == 9."
      }
    ],
    constraints: [
      "2 <= nums.length <= 10000",
      "-1000000000 <= nums[i] <= 1000000000",
      "-1000000000 <= target <= 1000000000",
      "Exactly one valid answer exists."
    ],
    hints: [
      "Try using a HashMap.",
      "For every number, search for target - number."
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
      python: `from typing import List

class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:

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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] ans = new Solution().twoSum(nums, target);
        System.out.println(Arrays.toString(ans).replace(" ", ""));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int target;
    cin >> target;
    vector<int> ans = Solution().twoSum(nums, target);
    cout << "[" << ans[0] << "," << ans[1] << "]";
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:1+n]
target = data[n+1]
print(str(Solution().twoSum(nums, target)).replace(" ", ""))`
    },
    testCases: [
      { input: "4\n2 7 11 15\n9", expectedOutput: "[0,1]" },
      { input: "3\n3 2 4\n6", expectedOutput: "[1,2]" },
      { input: "2\n3 3\n6", expectedOutput: "[0,1]" }
    ],
    explanation:
      "Use a HashMap to store each number and its index. For every number, check whether its complement exists.",
    solution: {
      java: `import java.util.*;
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer,Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (map.containsKey(need)) return new int[]{map.get(need), i};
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
        unordered_map<int,int> mp;
        for (int i = 0; i < nums.size(); i++) {
            int need = target - nums[i];
            if (mp.count(need)) return {mp[need], i};
            mp[nums[i]] = i;
        }
        return {};
    }
};`,
      python: `from typing import List

class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, num in enumerate(nums):
            need = target - num
            if need in seen:
                return [seen[need], i]
            seen[num] = i
        return []`
    }
  },

  // 2. CONTAINS DUPLICATE
  {
    title: "Contains Duplicate",
    slug: "contains-duplicate",
    difficulty: "Easy",
    topics: ["Array", "HashSet"],
    description:
      "Given an integer array nums, return true if any value appears at least twice, and return false if every element is distinct.",
    examples: [
      {
        input: "nums = [1,2,3,1]",
        output: "true",
        explanation: "The number 1 appears more than once."
      },
      {
        input: "nums = [1,2,3,4]",
        output: "false",
        explanation: "Every element is distinct."
      }
    ],
    constraints: [
      "1 <= nums.length <= 100000",
      "-1000000000 <= nums[i] <= 1000000000"
    ],
    hints: [
      "A HashSet can store values already visited.",
      "If a value is already present, a duplicate exists."
    ],
    starterCode: {
      java: `import java.util.*;
class Solution {
    public boolean containsDuplicate(int[] nums) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {

    }
};`,
      python: `from typing import List
class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:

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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(new Solution().containsDuplicate(nums));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << (Solution().containsDuplicate(nums) ? "true" : "false");
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:1+n]
print(str(Solution().containsDuplicate(nums)).lower())`
    },
    testCases: [
      { input: "4\n1 2 3 1", expectedOutput: "true" },
      { input: "4\n1 2 3 4", expectedOutput: "false" },
      { input: "5\n1 1 1 3 3", expectedOutput: "true" }
    ],
    explanation:
      "Use a HashSet to track visited numbers. If a number is already present, return true. Otherwise, add it to the set.",
    solution: {
      java: `import java.util.*;
class Solution {
    public boolean containsDuplicate(int[] nums) {
        HashSet<Integer> set = new HashSet<>();
        for (int num : nums) {
            if (!set.add(num)) return true;
        }
        return false;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> st;
        for (int num : nums) {
            if (!st.insert(num).second) return true;
        }
        return false;
    }
};`,
      python: `from typing import List
class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for num in nums:
            if num in seen:
                return True
            seen.add(num)
        return False`
    }
  },

  // 3. VALID ANAGRAM
  {
    title: "Valid Anagram",
    slug: "valid-anagram",
    difficulty: "Easy",
    topics: ["HashMap", "String", "Sorting"],
    description:
      "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
    examples: [
      {
        input: 's = "anagram", t = "nagaram"',
        output: "true",
        explanation: "Both strings contain the same characters."
      },
      {
        input: 's = "rat", t = "car"',
        output: "false",
        explanation: "The character frequencies are different."
      }
    ],
    constraints: [
      "1 <= s.length, t.length <= 50000",
      "s and t consist of lowercase English letters."
    ],
    hints: [
      "Anagrams have equal character frequencies.",
      "Count the frequency of each character."
    ],
    starterCode: {
      java: `class Solution {
    public boolean isAnagram(String s, String t) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    bool isAnagram(string s, string t) {

    }
};`,
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:

`
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();
        System.out.println(new Solution().isAnagram(s, t));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    string s, t;
    cin >> s >> t;
    cout << (Solution().isAnagram(s, t) ? "true" : "false");
    return 0;
}`,
      python: `import sys
{{USER_CODE}}
data = sys.stdin.read().split()
s, t = data[0], data[1]
print(str(Solution().isAnagram(s, t)).lower())`
    },
    testCases: [
      { input: "anagram\nnagaram", expectedOutput: "true" },
      { input: "rat\ncar", expectedOutput: "false" },
      { input: "listen\nsilent", expectedOutput: "true" }
    ],
    explanation:
      "Compare the frequency of every character in both strings.",
    solution: {
      java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        for (int value : count) if (value != 0) return false;
        return true;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        vector<int> count(26, 0);
        for (int i = 0; i < s.size(); i++) {
            count[s[i] - 'a']++;
            count[t[i] - 'a']--;
        }
        for (int x : count) if (x != 0) return false;
        return true;
    }
};`,
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        return sorted(s) == sorted(t)`
    }
  },

  // 4. MAXIMUM SUBARRAY
  {
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "Easy",
    topics: ["Array", "Dynamic Programming", "Kadane's Algorithm"],
    description:
      "Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.",
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has sum 6."
      }
    ],
    constraints: [
      "1 <= nums.length <= 100000",
      "-10000 <= nums[i] <= 10000"
    ],
    hints: [
      "Try Kadane's algorithm.",
      "At each index, decide whether to extend or restart the subarray."
    ],
    starterCode: {
      java: `class Solution {
    public int maxSubArray(int[] nums) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int maxSubArray(vector<int>& nums) {

    }
};`,
      python: `from typing import List
class Solution:
    def maxSubArray(self, nums: List[int]) -> int:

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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(new Solution().maxSubArray(nums));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << Solution().maxSubArray(nums);
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:1+n]
print(Solution().maxSubArray(nums))`
    },
    testCases: [
      {
        input: "9\n-2 1 -3 4 -1 2 1 -5 4",
        expectedOutput: "6"
      },
      { input: "1\n1", expectedOutput: "1" },
      { input: "5\n5 4 -1 7 8", expectedOutput: "23" }
    ],
    explanation:
      "Kadane's algorithm maintains the best subarray sum ending at the current position and the global maximum.",
    solution: {
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        int current = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            current = Math.max(nums[i], current + nums[i]);
            best = Math.max(best, current);
        }
        return best;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int current = nums[0], best = nums[0];
        for (int i = 1; i < nums.size(); i++) {
            current = max(nums[i], current + nums[i]);
            best = max(best, current);
        }
        return best;
    }
};`,
      python: `from typing import List
class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        current = best = nums[0]
        for num in nums[1:]:
            current = max(num, current + num)
            best = max(best, current)
        return best`
    }
  },

  // 5. BEST TIME TO BUY AND SELL STOCK
  {
    title: "Best Time to Buy and Sell Stock",
    slug: "best-time-to-buy-and-sell-stock",
    difficulty: "Easy",
    topics: ["Array", "Dynamic Programming"],
    description:
      "You are given an array prices where prices[i] is the price of a stock on day i. Choose one day to buy and a later day to sell to maximize profit. Return the maximum profit.",
    examples: [
      {
        input: "prices = [7,1,5,3,6,4]",
        output: "5",
        explanation: "Buy at 1 and sell at 6."
      }
    ],
    constraints: [
      "1 <= prices.length <= 100000",
      "0 <= prices[i] <= 10000"
    ],
    hints: [
      "Keep track of the minimum price seen so far.",
      "Calculate the profit at each day."
    ],
    starterCode: {
      java: `class Solution {
    public int maxProfit(int[] prices) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int maxProfit(vector<int>& prices) {

    }
};`,
      python: `from typing import List
class Solution:
    def maxProfit(self, prices: List[int]) -> int:

`
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();
        System.out.println(new Solution().maxProfit(prices));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> prices(n);
    for (int i = 0; i < n; i++) cin >> prices[i];
    cout << Solution().maxProfit(prices);
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
prices = data[1:1+n]
print(Solution().maxProfit(prices))`
    },
    testCases: [
      { input: "6\n7 1 5 3 6 4", expectedOutput: "5" },
      { input: "5\n7 6 4 3 1", expectedOutput: "0" },
      { input: "2\n1 5", expectedOutput: "4" }
    ],
    explanation:
      "Track the minimum price so far and update the maximum profit using the current price.",
    solution: {
      java: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE, profit = 0;
        for (int price : prices) {
            minPrice = Math.min(minPrice, price);
            profit = Math.max(profit, price - minPrice);
        }
        return profit;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX, profit = 0;
        for (int price : prices) {
            minPrice = min(minPrice, price);
            profit = max(profit, price - minPrice);
        }
        return profit;
    }
};`,
      python: `from typing import List
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = float('inf')
        profit = 0
        for price in prices:
            min_price = min(min_price, price)
            profit = max(profit, price - min_price)
        return profit`
    }
  },

  // 6. MOVE ZEROES
  {
    title: "Move Zeroes",
    slug: "move-zeroes",
    difficulty: "Easy",
    topics: ["Array", "Two Pointers"],
    description:
      "Given an integer array nums, move all zeroes to the end while maintaining the relative order of non-zero elements. Modify the array in-place.",
    examples: [
      {
        input: "nums = [0,1,0,3,12]",
        output: "[1,3,12,0,0]",
        explanation: "All non-zero values keep their relative order."
      }
    ],
    constraints: [
      "1 <= nums.length <= 10000",
      "-2^31 <= nums[i] <= 2^31 - 1"
    ],
    hints: [
      "Use a pointer to track the next position for a non-zero value.",
      "Move non-zero values forward."
    ],
    starterCode: {
      java: `class Solution {
    public void moveZeroes(int[] nums) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    void moveZeroes(vector<int>& nums) {

    }
};`,
      python: `from typing import List
class Solution:
    def moveZeroes(self, nums: List[int]) -> None:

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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        new Solution().moveZeroes(nums);
        System.out.println(Arrays.toString(nums).replace(" ", ""));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    Solution().moveZeroes(nums);
    cout << "[";
    for (int i = 0; i < n; i++) {
        if (i) cout << ",";
        cout << nums[i];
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
Solution().moveZeroes(nums)
print(str(nums).replace(" ", ""))`
    },
    testCases: [
      {
        input: "5\n0 1 0 3 12",
        expectedOutput: "[1,3,12,0,0]"
      },
      { input: "1\n0", expectedOutput: "[0]" },
      { input: "4\n1 2 3 4", expectedOutput: "[1,2,3,4]" }
    ],
    explanation:
      "Use a write pointer to place every non-zero number in order, then fill the remaining positions with zeroes.",
    solution: {
      java: `class Solution {
    public void moveZeroes(int[] nums) {
        int index = 0;
        for (int num : nums) {
            if (num != 0) nums[index++] = num;
        }
        while (index < nums.length) nums[index++] = 0;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int index = 0;
        for (int num : nums) {
            if (num != 0) nums[index++] = num;
        }
        while (index < nums.size()) nums[index++] = 0;
    }
};`,
      python: `from typing import List
class Solution:
    def moveZeroes(self, nums: List[int]) -> None:
        index = 0
        for num in nums:
            if num != 0:
                nums[index] = num
                index += 1
        while index < len(nums):
            nums[index] = 0
            index += 1`
    }
  },

  // 7. SINGLE NUMBER
  {
    title: "Single Number",
    slug: "single-number",
    difficulty: "Easy",
    topics: ["Array", "Bit Manipulation"],
    description:
      "Given a non-empty array of integers nums, every element appears twice except for one. Find that single element.",
    examples: [
      {
        input: "nums = [2,2,1]",
        output: "1",
        explanation: "The number 1 appears only once."
      }
    ],
    constraints: [
      "1 <= nums.length <= 30000",
      "Each element appears twice except one element."
    ],
    hints: [
      "XOR of two equal numbers is zero.",
      "XOR all the elements."
    ],
    starterCode: {
      java: `class Solution {
    public int singleNumber(int[] nums) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int singleNumber(vector<int>& nums) {

    }
};`,
      python: `from typing import List
class Solution:
    def singleNumber(self, nums: List[int]) -> int:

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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(new Solution().singleNumber(nums));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << Solution().singleNumber(nums);
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:1+n]
print(Solution().singleNumber(nums))`
    },
    testCases: [
      { input: "3\n2 2 1", expectedOutput: "1" },
      { input: "5\n4 1 2 1 2", expectedOutput: "4" },
      { input: "1\n1", expectedOutput: "1" }
    ],
    explanation:
      "XOR cancels equal pairs, leaving only the element that appears once.",
    solution: {
      java: `class Solution {
    public int singleNumber(int[] nums) {
        int ans = 0;
        for (int num : nums) ans ^= num;
        return ans;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int ans = 0;
        for (int num : nums) ans ^= num;
        return ans;
    }
};`,
      python: `from typing import List
class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        ans = 0
        for num in nums:
            ans ^= num
        return ans`
    }
  },

  // 8. MAJORITY ELEMENT
  {
    title: "Majority Element",
    slug: "majority-element",
    difficulty: "Easy",
    topics: ["Array", "HashMap", "Boyer-Moore Voting"],
    description:
      "Given an array nums of size n, return the majority element. The majority element appears more than floor(n / 2) times. You may assume that the majority element always exists.",
    examples: [
      {
        input: "nums = [3,2,3]",
        output: "3",
        explanation: "The number 3 appears twice."
      }
    ],
    constraints: [
      "1 <= nums.length <= 50000",
      "-1000000000 <= nums[i] <= 1000000000",
      "The majority element always exists."
    ],
    hints: [
      "Try Boyer-Moore Voting Algorithm.",
      "Maintain a candidate and a count."
    ],
    starterCode: {
      java: `class Solution {
    public int majorityElement(int[] nums) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int majorityElement(vector<int>& nums) {

    }
};`,
      python: `from typing import List
class Solution:
    def majorityElement(self, nums: List[int]) -> int:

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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        System.out.println(new Solution().majorityElement(nums));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << Solution().majorityElement(nums);
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
data = list(map(int, sys.stdin.read().split()))
n = data[0]
nums = data[1:1+n]
print(Solution().majorityElement(nums))`
    },
    testCases: [
      { input: "3\n3 2 3", expectedOutput: "3" },
      { input: "7\n2 2 1 1 1 2 2", expectedOutput: "2" },
      { input: "1\n1", expectedOutput: "1" }
    ],
    explanation:
      "Boyer-Moore Voting Algorithm maintains a candidate and balances counts to find the majority element.",
    solution: {
      java: `class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, count = 0;
        for (int num : nums) {
            if (count == 0) candidate = num;
            count += (num == candidate) ? 1 : -1;
        }
        return candidate;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0, count = 0;
        for (int num : nums) {
            if (count == 0) candidate = num;
            count += (num == candidate) ? 1 : -1;
        }
        return candidate;
    }
};`,
      python: `from typing import List
class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        candidate = None
        count = 0
        for num in nums:
            if count == 0:
                candidate = num
            count += 1 if num == candidate else -1
        return candidate`
    }
  },

  // 9. PALINDROME NUMBER
  {
    title: "Palindrome Number",
    slug: "palindrome-number",
    difficulty: "Easy",
    topics: ["Math"],
    description:
      "Given an integer x, return true if x is a palindrome, and false otherwise.",
    examples: [
      {
        input: "x = 121",
        output: "true",
        explanation: "121 reads the same forward and backward."
      },
      {
        input: "x = -121",
        output: "false",
        explanation: "Negative numbers are not palindromes."
      }
    ],
    constraints: [
      "-2^31 <= x <= 2^31 - 1"
    ],
    hints: [
      "Negative numbers cannot be palindromes.",
      "Compare the number with its reversed form."
    ],
    starterCode: {
      java: `class Solution {
    public boolean isPalindrome(int x) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    bool isPalindrome(int x) {

    }
};`,
      python: `class Solution:
    def isPalindrome(self, x: int) -> bool:

`
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        System.out.println(new Solution().isPalindrome(x));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int x;
    cin >> x;
    cout << (Solution().isPalindrome(x) ? "true" : "false");
    return 0;
}`,
      python: `import sys
{{USER_CODE}}
x = int(sys.stdin.read().strip())
print(str(Solution().isPalindrome(x)).lower())`
    },
    testCases: [
      { input: "121", expectedOutput: "true" },
      { input: "-121", expectedOutput: "false" },
      { input: "10", expectedOutput: "false" }
    ],
    explanation:
      "Reverse the digits and compare the reversed number with the original. Negative numbers are not palindromes.",
    solution: {
      java: `class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0) return false;
        int original = x, reversed = 0;
        while (x > 0) {
            reversed = reversed * 10 + x % 10;
            x /= 10;
        }
        return original == reversed;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    bool isPalindrome(int x) {
        if (x < 0) return false;
        int original = x;
        long long reversed = 0;
        while (x > 0) {
            reversed = reversed * 10 + x % 10;
            x /= 10;
        }
        return original == reversed;
    }
};`,
      python: `class Solution:
    def isPalindrome(self, x: int) -> bool:
        if x < 0:
            return False
        return str(x) == str(x)[::-1]`
    }
  },

  // 10. FIZZ BUZZ
  {
    title: "Fizz Buzz",
    slug: "fizz-buzz",
    difficulty: "Easy",
    topics: ["Math", "String", "Simulation"],
    description:
      "Given an integer n, return a list of strings answer where answer[i] is FizzBuzz if i is divisible by 3 and 5, Fizz if divisible by 3, Buzz if divisible by 5, or the number itself otherwise.",
    examples: [
      {
        input: "n = 5",
        output: '["1","2","Fizz","4","Buzz"]',
        explanation: "The values are generated according to the divisibility rules."
      }
    ],
    constraints: [
      "1 <= n <= 10000"
    ],
    hints: [
      "Check divisibility by both 3 and 5 first.",
      "Then check divisibility by 3 and 5 separately."
    ],
    starterCode: {
      java: `import java.util.*;
class Solution {
    public List<String> fizzBuzz(int n) {

    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    vector<string> fizzBuzz(int n) {

    }
};`,
      python: `from typing import List
class Solution:
    def fizzBuzz(self, n: int) -> List[str]:

`
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        List<String> ans = new Solution().fizzBuzz(n);

        StringBuilder output = new StringBuilder("[");
        for (int i = 0; i < ans.size(); i++) {
            if (i > 0) output.append(",");
            output.append("\\"").append(ans.get(i)).append("\\"");
        }
        output.append("]");
        System.out.println(output);
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<string> ans = Solution().fizzBuzz(n);
    cout << "[";
    for (int i = 0; i < ans.size(); i++) {
        if (i) cout << ",";
        cout << "\\"" << ans[i] << "\\"";
    }
    cout << "]";
    return 0;
}`,
      python: `import sys
from typing import List
{{USER_CODE}}
n = int(sys.stdin.read().strip())
print(str(Solution().fizzBuzz(n)).replace("'", '"').replace(" ", ""))`
    },
    testCases: [
      {
        input: "5",
        expectedOutput: '["1","2","Fizz","4","Buzz"]'
      },
      {
        input: "1",
        expectedOutput: '["1"]'
      },
      {
        input: "15",
        expectedOutput: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]'
      }
    ],
    explanation:
      "Iterate from 1 to n and apply the divisibility conditions in the correct order.",
    solution: {
      java: `import java.util.*;
class Solution {
    public List<String> fizzBuzz(int n) {
        List<String> ans = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) ans.add("FizzBuzz");
            else if (i % 3 == 0) ans.add("Fizz");
            else if (i % 5 == 0) ans.add("Buzz");
            else ans.add(String.valueOf(i));
        }
        return ans;
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
class Solution {
public:
    vector<string> fizzBuzz(int n) {
        vector<string> ans;
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) ans.push_back("FizzBuzz");
            else if (i % 3 == 0) ans.push_back("Fizz");
            else if (i % 5 == 0) ans.push_back("Buzz");
            else ans.push_back(to_string(i));
        }
        return ans;
    }
};`,
      python: `from typing import List
class Solution:
    def fizzBuzz(self, n: int) -> List[str]:
        ans = []
        for i in range(1, n + 1):
            if i % 15 == 0:
                ans.append("FizzBuzz")
            elif i % 3 == 0:
                ans.append("Fizz")
            elif i % 5 == 0:
                ans.append("Buzz")
            else:
                ans.append(str(i))
        return ans`
    }
  }
];

export default easyProblems;
