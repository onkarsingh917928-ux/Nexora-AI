
const hardProblems = [

{
  title: "Median of Two Sorted Arrays",
  slug: "median-of-two-sorted-arrays",
  difficulty: "Hard",
  topics: ["Array", "Binary Search", "Divide and Conquer"],

  description:
    "Given two sorted arrays nums1 and nums2 of sizes m and n, return the median of the two sorted arrays. The overall time complexity should be O(log(m+n)).",

  examples: [
    {
      input: "nums1 = [1,3], nums2 = [2]",
      output: "2.00000",
      explanation: "The merged array is [1,2,3], so the median is 2."
    },
    {
      input: "nums1 = [1,2], nums2 = [3,4]",
      output: "2.50000",
      explanation: "The merged array is [1,2,3,4], so the median is (2+3)/2 = 2.5."
    }
  ],

  constraints: [
    "0 <= m <= 1000",
    "0 <= n <= 1000",
    "1 <= m+n <= 2000",
    "nums1 and nums2 are sorted in non-decreasing order."
  ],

  hints: [
    "Use binary search on the smaller array.",
    "Divide both arrays into left and right partitions.",
    "Find a partition where every left element is less than or equal to every right element."
  ],

  starterCode: {
    java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        // Your code here
    }
};`,
    python: `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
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

        int[] nums1 = new int[m];
        int[] nums2 = new int[n];

        for (int i = 0; i < m; i++) nums1[i] = sc.nextInt();
        for (int i = 0; i < n; i++) nums2[i] = sc.nextInt();

        Solution solution = new Solution();
        System.out.printf("%.5f%n", solution.findMedianSortedArrays(nums1, nums2));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int m, n;
    cin >> m >> n;

    vector<int> nums1(m), nums2(n);

    for (int i = 0; i < m; i++) cin >> nums1[i];
    for (int i = 0; i < n; i++) cin >> nums2[i];

    Solution solution;
    cout << fixed << setprecision(5)
         << solution.findMedianSortedArrays(nums1, nums2) << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    m, n = map(int, input().split())
    nums1 = list(map(int, input().split())) if m > 0 else []
    nums2 = list(map(int, input().split())) if n > 0 else []

    solution = Solution()
    print(f"{solution.findMedianSortedArrays(nums1, nums2):.5f}")`
  },

  testCases: [
    {
      input: "2 1\n1 3\n2",
      expectedOutput: "2.00000",
      isHidden: false
    },
    {
      input: "2 2\n1 2\n3 4",
      expectedOutput: "2.50000",
      isHidden: false
    },
    {
      input: "1 1\n0\n0",
      expectedOutput: "0.00000",
      isHidden: true
    },
    {
      input: "0 1\n\n5",
      expectedOutput: "5.00000",
      isHidden: true
    },
    {
      input: "3 2\n1 2 3\n4 5",
      expectedOutput: "3.00000",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.length;
        int n = nums2.length;

        int low = 0;
        int high = m;

        while (low <= high) {
            int cut1 = low + (high - low) / 2;
            int cut2 = (m + n + 1) / 2 - cut1;

            int left1 = cut1 == 0 ? Integer.MIN_VALUE : nums1[cut1 - 1];
            int left2 = cut2 == 0 ? Integer.MIN_VALUE : nums2[cut2 - 1];

            int right1 = cut1 == m ? Integer.MAX_VALUE : nums1[cut1];
            int right2 = cut2 == n ? Integer.MAX_VALUE : nums2[cut2];

            if (left1 <= right2 && left2 <= right1) {
                if ((m + n) % 2 == 0) {
                    return ((double) Math.max(left1, left2)
                          + Math.min(right1, right2)) / 2.0;
                }

                return Math.max(left1, left2);
            }

            if (left1 > right2) {
                high = cut1 - 1;
            } else {
                low = cut1 + 1;
            }
        }

        return 0.0;
    }
}`,
    cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        if (nums1.size() > nums2.size()) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.size();
        int n = nums2.size();

        int low = 0, high = m;

        while (low <= high) {
            int cut1 = low + (high - low) / 2;
            int cut2 = (m + n + 1) / 2 - cut1;

            int left1 = cut1 == 0 ? INT_MIN : nums1[cut1 - 1];
            int left2 = cut2 == 0 ? INT_MIN : nums2[cut2 - 1];

            int right1 = cut1 == m ? INT_MAX : nums1[cut1];
            int right2 = cut2 == n ? INT_MAX : nums2[cut2];

            if (left1 <= right2 && left2 <= right1) {
                if ((m + n) % 2 == 0) {
                    return ((double)max(left1, left2)
                          + min(right1, right2)) / 2.0;
                }

                return max(left1, left2);
            }

            if (left1 > right2) {
                high = cut1 - 1;
            } else {
                low = cut1 + 1;
            }
        }

        return 0.0;
    }
};`,
    python: `from typing import List

class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        if len(nums1) > len(nums2):
            return self.findMedianSortedArrays(nums2, nums1)

        m, n = len(nums1), len(nums2)
        low, high = 0, m

        while low <= high:
            cut1 = (low + high) // 2
            cut2 = (m + n + 1) // 2 - cut1

            left1 = float("-inf") if cut1 == 0 else nums1[cut1 - 1]
            left2 = float("-inf") if cut2 == 0 else nums2[cut2 - 1]

            right1 = float("inf") if cut1 == m else nums1[cut1]
            right2 = float("inf") if cut2 == n else nums2[cut2]

            if left1 <= right2 and left2 <= right1:
                if (m + n) % 2 == 0:
                    return (max(left1, left2) + min(right1, right2)) / 2.0

                return float(max(left1, left2))

            if left1 > right2:
                high = cut1 - 1
            else:
                low = cut1 + 1

        return 0.0`
  },

  explanation:
    "Apply binary search on the smaller array to find a valid partition. The partition divides both arrays into left and right halves. A valid partition satisfies left1 <= right2 and left2 <= right1. For an even total length, the median is the average of the largest left element and smallest right element. For an odd total length, it is the largest left element. Time Complexity: O(log(min(m,n))). Space Complexity: O(1)."
},

{
  title: "Trapping Rain Water",
  slug: "trapping-rain-water",
  difficulty: "Hard",
  topics: ["Array", "Two Pointers", "Dynamic Programming", "Stack"],

  description:
    "Given an array height representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",

  examples: [
    {
      input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
      output: "6",
      explanation: "The elevation map can trap 6 units of rainwater."
    },
    {
      input: "height = [4,2,0,3,2,5]",
      output: "9",
      explanation: "The elevation map can trap 9 units of rainwater."
    }
  ],

  constraints: [
    "1 <= height.length <= 20000",
    "0 <= height[i] <= 100000"
  ],

  hints: [
    "Water above a bar depends on the tallest bars to its left and right.",
    "Use two pointers to track the maximum height on both sides.",
    "Process the side with the smaller maximum height."
  ],

  starterCode: {
    java: `class Solution {
    public int trap(int[] height) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        // Your code here
    }
};`,
    python: `class Solution:
    def trap(self, height: List[int]) -> int:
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
        int[] height = new int[n];

        for (int i = 0; i < n; i++) {
            height[i] = sc.nextInt();
        }

        Solution solution = new Solution();
        System.out.println(solution.trap(height));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> height(n);
    for (int i = 0; i < n; i++) cin >> height[i];

    Solution solution;
    cout << solution.trap(height) << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    height = list(map(int, input().split()))

    solution = Solution()
    print(solution.trap(height))`
  },

  testCases: [
    {
      input: "12\n0 1 0 2 1 0 1 3 2 1 2 1",
      expectedOutput: "6",
      isHidden: false
    },
    {
      input: "6\n4 2 0 3 2 5",
      expectedOutput: "9",
      isHidden: false
    },
    {
      input: "3\n1 2 3",
      expectedOutput: "0",
      isHidden: true
    },
    {
      input: "5\n3 0 2 0 4",
      expectedOutput: "7",
      isHidden: true
    },
    {
      input: "4\n5 5 5 5",
      expectedOutput: "0",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int trap(int[] height) {
        int left = 0;
        int right = height.length - 1;

        int leftMax = 0;
        int rightMax = 0;
        int water = 0;

        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    water += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    water += rightMax - height[right];
                }
                right--;
            }
        }

        return water;
    }
}`,
    cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0;
        int right = height.size() - 1;

        int leftMax = 0;
        int rightMax = 0;
        int water = 0;

        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    water += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    water += rightMax - height[right];
                }
                right--;
            }
        }

        return water;
    }
};`,
    python: `from typing import List

class Solution:
    def trap(self, height: List[int]) -> int:
        left = 0
        right = len(height) - 1

        left_max = 0
        right_max = 0
        water = 0

        while left < right:
            if height[left] < height[right]:
                if height[left] >= left_max:
                    left_max = height[left]
                else:
                    water += left_max - height[left]
                left += 1
            else:
                if height[right] >= right_max:
                    right_max = height[right]
                else:
                    water += right_max - height[right]
                right -= 1

        return water`
  },

  explanation:
    "Use two pointers at the beginning and end of the array. Maintain the maximum height seen from each side. Process the side with the smaller current height because its maximum boundary determines the trapped water. If the current height is below that side's maximum, add the difference to the answer; otherwise update the maximum. Time Complexity: O(n). Space Complexity: O(1)."
},

 
{
  title: "Regular Expression Matching",
  slug: "regular-expression-matching",
  difficulty: "Hard",
  topics: ["String", "Dynamic Programming", "Recursion"],

  description: "Given an input string s and a pattern p, implement regular expression matching with support for '.' (matches any single character) and '*' (matches zero or more of the preceding element). The matching must cover the entire input string.",

  examples: [
    {
      input: 's = "aa", p = "a"',
      output: "false",
      explanation: "The pattern does not match the entire string."
    },
    {
      input: 's = "aa", p = "a*"',
      output: "true",
      explanation: "The star allows the preceding a to repeat."
    },
    {
      input: 's = "ab", p = ".*"',
      output: "true",
      explanation: "Dot matches any character and star allows repetition."
    }
  ],

  constraints: [
    "1 <= s.length <= 20",
    "1 <= p.length <= 30",
    "s contains only lowercase English letters.",
    "p contains lowercase English letters, '.' and '*'.",
    "Every '*' has a valid preceding character."
  ],

  hints: [
    "Use two-dimensional dynamic programming.",
    "dp[i][j] represents whether the first i characters of s match the first j characters of p.",
    "When the pattern character is '*', consider zero occurrences or one/more occurrences."
  ],

  starterCode: {
    java: `class Solution {
    public boolean isMatch(String s, String p) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    bool isMatch(string s, string p) {
        // Your code here
    }
};`,
    python: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        String p = sc.nextLine();

        Solution solution = new Solution();
        System.out.println(solution.isMatch(s, p));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    string s, p;
    getline(cin, s);
    getline(cin, p);

    Solution solution;
    cout << (solution.isMatch(s, p) ? "true" : "false") << endl;
    return 0;
}`,
    python: `{{USER_CODE}}

if __name__ == "__main__":
    s = input()
    p = input()

    solution = Solution()
    print(str(solution.isMatch(s, p)).lower())`
  },

  testCases: [
    { input: "aa\na", expectedOutput: "false", isHidden: false },
    { input: "aa\na*", expectedOutput: "true", isHidden: false },
    { input: "ab\n.*", expectedOutput: "true", isHidden: false },
    { input: "aab\nc*a*b", expectedOutput: "true", isHidden: true },
    { input: "mississippi\nmis*is*p*.", expectedOutput: "false", isHidden: true },
    { input: "aaa\na*a", expectedOutput: "true", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public boolean isMatch(String s, String p) {
        int m = s.length();
        int n = p.length();

        boolean[][] dp = new boolean[m + 1][n + 1];
        dp[0][0] = true;

        for (int j = 2; j <= n; j++) {
            if (p.charAt(j - 1) == '*') {
                dp[0][j] = dp[0][j - 2];
            }
        }

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                char pc = p.charAt(j - 1);

                if (pc == '.' || pc == s.charAt(i - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else if (pc == '*') {
                    dp[i][j] = dp[i][j - 2];

                    char prev = p.charAt(j - 2);

                    if (prev == '.' || prev == s.charAt(i - 1)) {
                        dp[i][j] |= dp[i - 1][j];
                    }
                }
            }
        }

        return dp[m][n];
    }
}`,
    cpp: `class Solution {
public:
    bool isMatch(string s, string p) {
        int m = s.size();
        int n = p.size();

        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));
        dp[0][0] = true;

        for (int j = 2; j <= n; j++) {
            if (p[j - 1] == '*') {
                dp[0][j] = dp[0][j - 2];
            }
        }

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                char pc = p[j - 1];

                if (pc == '.' || pc == s[i - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else if (pc == '*') {
                    dp[i][j] = dp[i][j - 2];

                    char prev = p[j - 2];

                    if (prev == '.' || prev == s[i - 1]) {
                        dp[i][j] = dp[i][j] || dp[i - 1][j];
                    }
                }
            }
        }

        return dp[m][n];
    }
};`,
    python: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)

        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[0][0] = True

        for j in range(2, n + 1):
            if p[j - 1] == "*":
                dp[0][j] = dp[0][j - 2]

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                pc = p[j - 1]

                if pc == "." or pc == s[i - 1]:
                    dp[i][j] = dp[i - 1][j - 1]

                elif pc == "*":
                    dp[i][j] = dp[i][j - 2]

                    prev = p[j - 2]

                    if prev == "." or prev == s[i - 1]:
                        dp[i][j] = dp[i][j] or dp[i - 1][j]

        return dp[m][n]`
  },

  explanation: "Use dynamic programming where dp[i][j] represents whether the first i characters of s match the first j characters of p. A normal matching character or dot uses the diagonal previous state. For '*', first consider zero occurrences using dp[i][j-2]. If the preceding pattern character matches the current string character, also consider dp[i-1][j]. Time Complexity: O(m*n). Space Complexity: O(m*n)."
},


{
  title: "Merge k Sorted Lists",
  slug: "merge-k-sorted-lists",
  difficulty: "Hard",
  topics: ["Linked List", "Divide and Conquer", "Heap", "Merge Sort"],

  description: "You are given an array of k linked lists, each sorted in ascending order. Merge all the linked lists into one sorted linked list and return its head.",

  examples: [
    {
      input: "lists = [[1,4,5],[1,3,4],[2,6]]",
      output: "[1,1,2,3,4,4,5,6]",
      explanation: "All linked lists are merged into one sorted list."
    },
    {
      input: "lists = []",
      output: "[]",
      explanation: "There are no linked lists."
    },
    {
      input: "lists = [[]]",
      output: "[]",
      explanation: "The only linked list is empty."
    }
  ],

  constraints: [
    "k == lists.length",
    "0 <= k <= 10000",
    "0 <= lists[i].length <= 500",
    "-10000 <= Node.val <= 10000",
    "The total number of nodes does not exceed 10000."
  ],

  hints: [
    "A min-heap can efficiently find the smallest current node.",
    "Alternatively, merge lists in pairs using divide and conquer.",
    "The divide-and-conquer solution takes O(N log k) time."
  ],

  starterCode: {
    java: `class ListNode {
    int val;
    ListNode next;

    ListNode() {}
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        // Your code here
    }
}`,
    cpp: `struct ListNode {
    int val;
    ListNode *next;

    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode *next) : val(x), next(next) {}
};

class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        // Your code here
    }
};`,
    python: `from typing import Optional, List

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    static ListNode buildList(int[] values) {
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;

        for (int value : values) {
            current.next = new ListNode(value);
            current = current.next;
        }

        return dummy.next;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int k = sc.nextInt();
        ListNode[] lists = new ListNode[k];

        for (int i = 0; i < k; i++) {
            int size = sc.nextInt();
            int[] values = new int[size];

            for (int j = 0; j < size; j++) {
                values[j] = sc.nextInt();
            }

            lists[i] = buildList(values);
        }

        Solution solution = new Solution();
        ListNode result = solution.mergeKLists(lists);

        List<Integer> output = new ArrayList<>();

        while (result != null) {
            output.add(result.val);
            result = result.next;
        }

        System.out.println(output);
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int k;
    cin >> k;

    vector<ListNode*> lists(k);

    for (int i = 0; i < k; i++) {
        int size;
        cin >> size;

        ListNode dummy(0);
        ListNode* current = &dummy;

        for (int j = 0; j < size; j++) {
            int value;
            cin >> value;

            current->next = new ListNode(value);
            current = current->next;
        }

        lists[i] = dummy.next;
    }

    Solution solution;
    ListNode* result = solution.mergeKLists(lists);

    vector<int> output;

    while (result != nullptr) {
        output.push_back(result->val);
        result = result->next;
    }

    cout << "[";
    for (int i = 0; i < (int)output.size(); i++) {
        if (i) cout << ",";
        cout << output[i];
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import Optional, List
{{USER_CODE}}

if __name__ == "__main__":
    k = int(input())
    lists = []

    for _ in range(k):
        data = list(map(int, input().split()))
        size = data[0]
        values = data[1:]

        dummy = ListNode()
        current = dummy

        for value in values[:size]:
            current.next = ListNode(value)
            current = current.next

        lists.append(dummy.next)

    solution = Solution()
    result = solution.mergeKLists(lists)

    output = []
    while result:
        output.append(result.val)
        result = result.next

    print(output)`
  },

  testCases: [
    {
      input: "3\n3 1 4 5\n3 1 3 4\n2 2 6",
      expectedOutput: "[1,1,2,3,4,4,5,6]",
      isHidden: false
    },
    {
      input: "0",
      expectedOutput: "[]",
      isHidden: false
    },
    {
      input: "1\n0",
      expectedOutput: "[]",
      isHidden: true
    },
    {
      input: "2\n1 -2\n2 -1 0",
      expectedOutput: "[-2,-1,0]",
      isHidden: true
    },
    {
      input: "2\n2 1 4\n2 2 3",
      expectedOutput: "[1,2,3,4]",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        return mergeRange(lists, 0, lists.length - 1);
    }

    private ListNode mergeRange(ListNode[] lists, int left, int right) {
        if (left > right) return null;
        if (left == right) return lists[left];

        int mid = left + (right - left) / 2;

        ListNode a = mergeRange(lists, left, mid);
        ListNode b = mergeRange(lists, mid + 1, right);

        return mergeTwo(a, b);
    }

    private ListNode mergeTwo(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;

        while (a != null && b != null) {
            if (a.val <= b.val) {
                current.next = a;
                a = a.next;
            } else {
                current.next = b;
                b = b.next;
            }
            current = current.next;
        }

        current.next = (a != null) ? a : b;
        return dummy.next;
    }
}`,
    cpp: `class Solution {
    ListNode* mergeTwo(ListNode* a, ListNode* b) {
        ListNode dummy(0);
        ListNode* current = &dummy;

        while (a && b) {
            if (a->val <= b->val) {
                current->next = a;
                a = a->next;
            } else {
                current->next = b;
                b = b->next;
            }

            current = current->next;
        }

        current->next = a ? a : b;
        return dummy.next;
    }

    ListNode* mergeRange(vector<ListNode*>& lists, int left, int right) {
        if (left > right) return nullptr;
        if (left == right) return lists[left];

        int mid = left + (right - left) / 2;

        ListNode* a = mergeRange(lists, left, mid);
        ListNode* b = mergeRange(lists, mid + 1, right);

        return mergeTwo(a, b);
    }

public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        return mergeRange(lists, 0, (int)lists.size() - 1);
    }
};`,
    python: `from typing import Optional, List

class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        def merge_two(a, b):
            dummy = ListNode()
            current = dummy

            while a and b:
                if a.val <= b.val:
                    current.next = a
                    a = a.next
                else:
                    current.next = b
                    b = b.next

                current = current.next

            current.next = a if a else b
            return dummy.next

        def merge_range(left, right):
            if left > right:
                return None

            if left == right:
                return lists[left]

            mid = (left + right) // 2

            a = merge_range(left, mid)
            b = merge_range(mid + 1, right)

            return merge_two(a, b)

        return merge_range(0, len(lists) - 1)`
  },

  explanation: "Use divide and conquer to merge the linked lists. Recursively divide the list array into two halves until each section contains one linked list. Merge two sorted linked lists using a dummy node and two pointers. Time Complexity: O(N log k), where N is the total number of nodes. Space Complexity: O(log k) for recursion."
},


{
  title: "First Missing Positive",
  slug: "first-missing-positive",
  difficulty: "Hard",
  topics: ["Array", "Hash Table", "Sorting"],

  description: "Given an unsorted integer array nums, return the smallest positive integer that is not present in nums. You must solve the problem in O(n) time and use O(1) extra space.",

  examples: [
    {
      input: "nums = [1,2,0]",
      output: "3",
      explanation: "The smallest missing positive integer is 3."
    },
    {
      input: "nums = [3,4,-1,1]",
      output: "2",
      explanation: "The smallest missing positive integer is 2."
    },
    {
      input: "nums = [7,8,9,11,12]",
      output: "1",
      explanation: "The number 1 is missing."
    }
  ],

  constraints: [
    "1 <= nums.length <= 100000",
    "-2^31 <= nums[i] <= 2^31 - 1"
  ],

  hints: [
    "The answer must be between 1 and n+1.",
    "Place each valid positive number x at index x-1.",
    "After rearranging, find the first index where nums[i] != i+1."
  ],

  starterCode: {
    java: `class Solution {
    public int firstMissingPositive(int[] nums) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        // Your code here
    }
};`,
    python: `class Solution:
    def firstMissingPositive(self, nums: List[int]) -> int:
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
        System.out.println(solution.firstMissingPositive(nums));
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
    cout << solution.firstMissingPositive(nums) << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))

    solution = Solution()
    print(solution.firstMissingPositive(nums))`
  },

  testCases: [
    {
      input: "3\n1 2 0",
      expectedOutput: "3",
      isHidden: false
    },
    {
      input: "4\n3 4 -1 1",
      expectedOutput: "2",
      isHidden: false
    },
    {
      input: "5\n7 8 9 11 12",
      expectedOutput: "1",
      isHidden: false
    },
    {
      input: "1\n1",
      expectedOutput: "2",
      isHidden: true
    },
    {
      input: "4\n1 1 2 2",
      expectedOutput: "3",
      isHidden: true
    },
    {
      input: "5\n2 3 4 5 6",
      expectedOutput: "1",
      isHidden: true
    }
  ],

  solution: {
    java: `class Solution {
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;

        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 &&
                   nums[i] <= n &&
                   nums[nums[i] - 1] != nums[i]) {

                int correctIndex = nums[i] - 1;

                int temp = nums[i];
                nums[i] = nums[correctIndex];
                nums[correctIndex] = temp;
            }
        }

        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }

        return n + 1;
    }
}`,
    cpp: `class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        int n = nums.size();

        for (int i = 0; i < n; i++) {
            while (nums[i] >= 1 &&
                   nums[i] <= n &&
                   nums[nums[i] - 1] != nums[i]) {

                int correctIndex = nums[i] - 1;

                swap(nums[i], nums[correctIndex]);
            }
        }

        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }

        return n + 1;
    }
};`,
    python: `from typing import List

class Solution:
    def firstMissingPositive(self, nums: List[int]) -> int:
        n = len(nums)

        for i in range(n):
            while (1 <= nums[i] <= n and
                   nums[nums[i] - 1] != nums[i]):

                correct_index = nums[i] - 1

                nums[i], nums[correct_index] = (
                    nums[correct_index],
                    nums[i]
                )

        for i in range(n):
            if nums[i] != i + 1:
                return i + 1

        return n + 1`
  },

  explanation: "Use cyclic placement to put every valid number x at index x-1. Ignore numbers outside the range 1 to n and duplicates. After rearranging, scan the array. The first index i where nums[i] is not i+1 gives the missing positive integer. If every position is correct, return n+1. Time Complexity: O(n). Extra Space Complexity: O(1)."
},


{
  title: "Longest Valid Parentheses",
  slug: "longest-valid-parentheses",
  difficulty: "Hard",
  topics: ["String", "Dynamic Programming", "Stack"],

  description: "Given a string containing only '(' and ')', return the length of the longest valid (well-formed) parentheses substring.",

  examples: [
    { input: 's = "(()"', output: "2", explanation: 'The longest valid substring is "()".' },
    { input: 's = ")()())"', output: "4", explanation: 'The longest valid substring is "()()".' },
    { input: 's = ""', output: "0", explanation: "The string is empty." }
  ],

  constraints: [
    "0 <= s.length <= 30000",
    "s[i] is '(' or ')'."
  ],

  hints: [
    "Use a stack of indices.",
    "Keep a base index for the last unmatched closing parenthesis.",
    "Alternatively, use dynamic programming."
  ],

  starterCode: {
    java: `class Solution {
    public int longestValidParentheses(String s) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int longestValidParentheses(string s) {
        // Your code here
    }
};`,
    python: `class Solution:
    def longestValidParentheses(self, s: str) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();

        Solution solution = new Solution();
        System.out.println(solution.longestValidParentheses(s));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    string s;
    getline(cin, s);

    Solution solution;
    cout << solution.longestValidParentheses(s) << endl;
    return 0;
}`,
    python: `{{USER_CODE}}

if __name__ == "__main__":
    s = input()
    solution = Solution()
    print(solution.longestValidParentheses(s))`
  },

  testCases: [
    { input: "(()", expectedOutput: "2", isHidden: false },
    { input: ")()())", expectedOutput: "4", isHidden: false },
    { input: "\n", expectedOutput: "0", isHidden: false },
    { input: "()(())", expectedOutput: "6", isHidden: true },
    { input: "((()))", expectedOutput: "6", isHidden: true },
    { input: "()))(())", expectedOutput: "4", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int longestValidParentheses(String s) {
        Stack<Integer> stack = new Stack<>();
        stack.push(-1);

        int maxLength = 0;

        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                stack.push(i);
            } else {
                stack.pop();

                if (stack.isEmpty()) {
                    stack.push(i);
                } else {
                    maxLength = Math.max(maxLength, i - stack.peek());
                }
            }
        }

        return maxLength;
    }
}`,
    cpp: `class Solution {
public:
    int longestValidParentheses(string s) {
        stack<int> st;
        st.push(-1);

        int maxLength = 0;

        for (int i = 0; i < (int)s.size(); i++) {
            if (s[i] == '(') {
                st.push(i);
            } else {
                st.pop();

                if (st.empty()) {
                    st.push(i);
                } else {
                    maxLength = max(maxLength, i - st.top());
                }
            }
        }

        return maxLength;
    }
};`,
    python: `class Solution:
    def longestValidParentheses(self, s: str) -> int:
        stack = [-1]
        max_length = 0

        for i, char in enumerate(s):
            if char == "(":
                stack.append(i)
            else:
                stack.pop()

                if not stack:
                    stack.append(i)
                else:
                    max_length = max(max_length, i - stack[-1])

        return max_length`
  },

  explanation: "Maintain a stack of indices. Start with -1 as the base index. Push opening-parenthesis indices. For a closing parenthesis, pop the stack. If it becomes empty, push the current index as the new base. Otherwise, calculate the valid substring length using the difference between the current index and the stack top. Time Complexity: O(n). Space Complexity: O(n)."
},


{
  title: "N-Queens",
  slug: "n-queens",
  difficulty: "Hard",
  topics: ["Array", "Backtracking"],

  description: "Place n queens on an n x n chessboard so that no two queens attack each other. Return all distinct solutions. Each solution is represented as a list of strings, where Q represents a queen and . represents an empty square.",

  examples: [
    { input: "n = 4", output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]', explanation: "There are two distinct solutions." },
    { input: "n = 1", output: '[["Q"]]', explanation: "One queen fits on a one-cell board." }
  ],

  constraints: [
    "1 <= n <= 9",
    "All returned boards must be distinct."
  ],

  hints: [
    "Place one queen in each row.",
    "Track occupied columns and diagonals.",
    "Use backtracking when a placement conflicts."
  ],

  starterCode: {
    java: `class Solution {
    public List<List<String>> solveNQueens(int n) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        // Your code here
    }
};`,
    python: `class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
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

        Solution solution = new Solution();
        List<List<String>> result = solution.solveNQueens(n);

        System.out.println(result);
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    Solution solution;
    auto result = solution.solveNQueens(n);

    cout << "[";
    for (int i = 0; i < (int)result.size(); i++) {
        if (i) cout << ",";
        cout << "[";
        for (int j = 0; j < (int)result[i].size(); j++) {
            if (j) cout << ",";
            cout << '"' << result[i][j] << '"';
        }
        cout << "]";
    }
    cout << "]" << endl;
    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    solution = Solution()
    print(solution.solveNQueens(n))`
  },

  testCases: [
    { input: "1", expectedOutput: '[["Q"]]', isHidden: false },
    { input: "4", expectedOutput: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]', isHidden: false },
    { input: "2", expectedOutput: "[]", isHidden: true },
    { input: "3", expectedOutput: "[]", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        char[][] board = new char[n][n];

        for (char[] row : board) Arrays.fill(row, '.');

        boolean[] cols = new boolean[n];
        boolean[] diag1 = new boolean[2 * n - 1];
        boolean[] diag2 = new boolean[2 * n - 1];

        backtrack(0, board, cols, diag1, diag2, result);
        return result;
    }

    private void backtrack(int row, char[][] board,
                           boolean[] cols, boolean[] diag1,
                           boolean[] diag2, List<List<String>> result) {
        int n = board.length;

        if (row == n) {
            List<String> solution = new ArrayList<>();
            for (char[] line : board) solution.add(new String(line));
            result.add(solution);
            return;
        }

        for (int col = 0; col < n; col++) {
            int d1 = row - col + n - 1;
            int d2 = row + col;

            if (cols[col] || diag1[d1] || diag2[d2]) continue;

            board[row][col] = 'Q';
            cols[col] = diag1[d1] = diag2[d2] = true;

            backtrack(row + 1, board, cols, diag1, diag2, result);

            board[row][col] = '.';
            cols[col] = diag1[d1] = diag2[d2] = false;
        }
    }
}`,
    cpp: `class Solution {
    void backtrack(int row, int n, vector<string>& board,
                   vector<bool>& cols, vector<bool>& d1,
                   vector<bool>& d2, vector<vector<string>>& result) {
        if (row == n) {
            result.push_back(board);
            return;
        }

        for (int col = 0; col < n; col++) {
            int a = row - col + n - 1;
            int b = row + col;

            if (cols[col] || d1[a] || d2[b]) continue;

            board[row][col] = 'Q';
            cols[col] = d1[a] = d2[b] = true;

            backtrack(row + 1, n, board, cols, d1, d2, result);

            board[row][col] = '.';
            cols[col] = d1[a] = d2[b] = false;
        }
    }

public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<string> board(n, string(n, '.'));
        vector<bool> cols(n, false), d1(2*n-1, false), d2(2*n-1, false);

        backtrack(0, n, board, cols, d1, d2, result);
        return result;
    }
};`,
    python: `from typing import List

class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        result = []
        board = [["."] * n for _ in range(n)]

        cols = set()
        diag1 = set()
        diag2 = set()

        def backtrack(row):
            if row == n:
                result.append(["".join(line) for line in board])
                return

            for col in range(n):
                d1 = row - col
                d2 = row + col

                if col in cols or d1 in diag1 or d2 in diag2:
                    continue

                board[row][col] = "Q"
                cols.add(col)
                diag1.add(d1)
                diag2.add(d2)

                backtrack(row + 1)

                board[row][col] = "."
                cols.remove(col)
                diag1.remove(d1)
                diag2.remove(d2)

        backtrack(0)
        return result`
  },

  explanation: "Use backtracking to place one queen in each row. Track occupied columns and both diagonal directions. If a position is safe, place the queen and recurse to the next row. After exploring that choice, undo the placement. Every complete board is a valid solution. Complexity is exponential in n because all valid arrangements may need to be explored."
},


{
  title: "Word Ladder",
  slug: "word-ladder",
  difficulty: "Hard",
  topics: ["Hash Table", "String", "Breadth First Search"],

  description: "Given beginWord, endWord and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord. Only one letter may change at a time, and every intermediate word must exist in the dictionary. Return 0 if no sequence exists.",

  examples: [
    { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: "5", explanation: "One shortest sequence is hit -> hot -> dot -> dog -> cog." },
    { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]', output: "0", explanation: "The end word is not in the dictionary." }
  ],

  constraints: [
    "1 <= beginWord.length <= 10",
    "endWord.length == beginWord.length",
    "1 <= wordList.length <= 5000",
    "All words have the same length.",
    "Words contain lowercase English letters."
  ],

  hints: [
    "Treat each word as a node in a graph.",
    "Connect words that differ by one character.",
    "Use BFS to find the shortest transformation."
  ],

  starterCode: {
    java: `class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        // Your code here
    }
};`,
    python: `class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String beginWord = sc.next();
        String endWord = sc.next();
        int n = sc.nextInt();

        List<String> words = new ArrayList<>();
        for (int i = 0; i < n; i++) words.add(sc.next());

        Solution solution = new Solution();
        System.out.println(solution.ladderLength(beginWord, endWord, words));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    string beginWord, endWord;
    cin >> beginWord >> endWord;

    int n;
    cin >> n;

    vector<string> words(n);
    for (int i = 0; i < n; i++) cin >> words[i];

    Solution solution;
    cout << solution.ladderLength(beginWord, endWord, words) << endl;
    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    beginWord = input().strip()
    endWord = input().strip()
    n = int(input())
    words = [input().strip() for _ in range(n)]

    solution = Solution()
    print(solution.ladderLength(beginWord, endWord, words))`
  },

  testCases: [
    { input: "hit\ncog\n6\nhot\ndot\ndog\nlot\nlog\ncog", expectedOutput: "5", isHidden: false },
    { input: "hit\ncog\n5\nhot\ndot\ndog\nlot\nlog", expectedOutput: "0", isHidden: false },
    { input: "a\nc\n1\nc", expectedOutput: "2", isHidden: true },
    { input: "hot\ndog\n3\ndot\ndog\nlot", expectedOutput: "3", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> words = new HashSet<>(wordList);

        if (!words.contains(endWord)) return 0;

        Queue<String> queue = new LinkedList<>();
        queue.offer(beginWord);

        Set<String> visited = new HashSet<>();
        visited.add(beginWord);

        int steps = 1;

        while (!queue.isEmpty()) {
            int size = queue.size();

            for (int i = 0; i < size; i++) {
                String word = queue.poll();

                if (word.equals(endWord)) return steps;

                char[] chars = word.toCharArray();

                for (int j = 0; j < chars.length; j++) {
                    char original = chars[j];

                    for (char c = 'a'; c <= 'z'; c++) {
                        if (c == original) continue;

                        chars[j] = c;
                        String next = new String(chars);

                        if (words.contains(next) && visited.add(next)) {
                            queue.offer(next);
                        }
                    }

                    chars[j] = original;
                }
            }

            steps++;
        }

        return 0;
    }
}`,
    cpp: `class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> words(wordList.begin(), wordList.end());

        if (!words.count(endWord)) return 0;

        queue<string> q;
        q.push(beginWord);

        unordered_set<string> visited;
        visited.insert(beginWord);

        int steps = 1;

        while (!q.empty()) {
            int size = q.size();

            while (size--) {
                string word = q.front();
                q.pop();

                if (word == endWord) return steps;

                for (int i = 0; i < (int)word.size(); i++) {
                    char original = word[i];

                    for (char c = 'a'; c <= 'z'; c++) {
                        if (c == original) continue;

                        word[i] = c;

                        if (words.count(word) && visited.insert(word).second) {
                            q.push(word);
                        }
                    }

                    word[i] = original;
                }
            }

            steps++;
        }

        return 0;
    }
};`,
    python: `from typing import List
from collections import deque

class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:
        words = set(wordList)

        if endWord not in words:
            return 0

        queue = deque([beginWord])
        visited = {beginWord}
        steps = 1

        while queue:
            for _ in range(len(queue)):
                word = queue.popleft()

                if word == endWord:
                    return steps

                chars = list(word)

                for i in range(len(chars)):
                    original = chars[i]

                    for c in "abcdefghijklmnopqrstuvwxyz":
                        if c == original:
                            continue

                        chars[i] = c
                        nxt = "".join(chars)

                        if nxt in words and nxt not in visited:
                            visited.add(nxt)
                            queue.append(nxt)

                    chars[i] = original

            steps += 1

        return 0`
  },

  explanation: "Use breadth-first search because every transformation has equal cost. Start from beginWord and generate every possible one-character change. Add dictionary words to the queue only once. Process the queue level by level, where each level represents one additional word in the transformation sequence. Return the number of words when endWord is reached. Time Complexity: O(N*L*26), where N is the number of dictionary words and L is word length."
},

{
  title: "Sliding Window Maximum",
  slug: "sliding-window-maximum",
  difficulty: "Hard",
  topics: ["Array", "Queue", "Sliding Window", "Monotonic Queue"],

  description: "Given an integer array nums and a sliding window of size k that moves from left to right, return the maximum value in each window.",

  examples: [
    { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]", explanation: "The maximum values of the windows are returned." },
    { input: "nums = [1], k = 1", output: "[1]", explanation: "There is only one window." }
  ],

  constraints: [
    "1 <= nums.length <= 100000",
    "-10000 <= nums[i] <= 10000",
    "1 <= k <= nums.length"
  ],

  hints: [
    "Use a deque to store indices.",
    "Keep indices in decreasing order of their values.",
    "Remove indices that fall outside the current window."
  ],

  starterCode: {
    java: `class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        // Your code here
    }
};`,
    python: `class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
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

        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();

        int k = sc.nextInt();

        Solution solution = new Solution();
        System.out.println(Arrays.toString(solution.maxSlidingWindow(nums, k)));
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

    int k;
    cin >> k;

    Solution solution;
    vector<int> result = solution.maxSlidingWindow(nums, k);

    cout << "[";
    for (int i = 0; i < (int)result.size(); i++) {
        if (i) cout << ",";
        cout << result[i];
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))
    k = int(input())

    solution = Solution()
    print(solution.maxSlidingWindow(nums, k))`
  },

  testCases: [
    { input: "8\n1 3 -1 -3 5 3 6 7\n3", expectedOutput: "[3,3,5,5,6,7]", isHidden: false },
    { input: "1\n1\n1", expectedOutput: "[1]", isHidden: false },
    { input: "4\n4 3 2 1\n2", expectedOutput: "[4,3,2]", isHidden: true },
    { input: "5\n1 1 1 1 1\n3", expectedOutput: "[1,1,1]", isHidden: true },
    { input: "5\n-7 -8 7 5 7\n2", expectedOutput: "[-7,7,7,7]", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] result = new int[n - k + 1];

        Deque<Integer> deque = new ArrayDeque<>();
        int index = 0;

        for (int i = 0; i < n; i++) {
            while (!deque.isEmpty() && deque.peekFirst() <= i - k) {
                deque.pollFirst();
            }

            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) {
                deque.pollLast();
            }

            deque.offerLast(i);

            if (i >= k - 1) {
                result[index++] = nums[deque.peekFirst()];
            }
        }

        return result;
    }
}`,
    cpp: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        int n = nums.size();
        vector<int> result;

        deque<int> dq;

        for (int i = 0; i < n; i++) {
            while (!dq.empty() && dq.front() <= i - k) {
                dq.pop_front();
            }

            while (!dq.empty() && nums[dq.back()] <= nums[i]) {
                dq.pop_back();
            }

            dq.push_back(i);

            if (i >= k - 1) {
                result.push_back(nums[dq.front()]);
            }
        }

        return result;
    }
};`,
    python: `from typing import List
from collections import deque

class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        result = []
        dq = deque()

        for i in range(len(nums)):
            while dq and dq[0] <= i - k:
                dq.popleft()

            while dq and nums[dq[-1]] <= nums[i]:
                dq.pop()

            dq.append(i)

            if i >= k - 1:
                result.append(nums[dq[0]])

        return result`
  },

  explanation: "Use a monotonic decreasing deque containing indices. Remove indices outside the current window from the front. Remove smaller or equal values from the back because they cannot become maximum while the current element remains in the window. The front always contains the index of the maximum. Time Complexity: O(n). Space Complexity: O(k)."
},


{
  title: "Serialize and Deserialize Binary Tree",
  slug: "serialize-and-deserialize-binary-tree",
  difficulty: "Hard",
  topics: ["Tree", "Depth First Search", "Breadth First Search", "Design"],

  description: "Design an algorithm to serialize a binary tree into a string and deserialize the string back into the original tree structure.",

  examples: [
    { input: "root = [1,2,3,null,null,4,5]", output: "[1,2,3,null,null,4,5]", explanation: "The tree is restored with the same structure." },
    { input: "root = []", output: "[]", explanation: "An empty tree remains empty." }
  ],

  constraints: [
    "The number of nodes is between 0 and 10000.",
    "-1000 <= Node.val <= 1000",
    "The serialized representation must preserve tree structure."
  ],

  hints: [
    "Use preorder traversal.",
    "Represent null children using a special marker.",
    "During deserialization, consume tokens in the same traversal order."
  ],

  starterCode: {
    java: `class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int val) {
        this.val = val;
    }
}

class Codec {
    public String serialize(TreeNode root) {
        // Your code here
    }

    public TreeNode deserialize(String data) {
        // Your code here
    }
}`,
    cpp: `struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;

    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Codec {
public:
    string serialize(TreeNode* root) {
        // Your code here
    }

    TreeNode* deserialize(string data) {
        // Your code here
    }
};`,
    python: `from typing import Optional

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        # Your code here
        pass

    def deserialize(self, data: str) -> Optional[TreeNode]:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    static TreeNode build(String[] values) {
        if (values.length == 0 || values[0].equals("null")) return null;

        TreeNode root = new TreeNode(Integer.parseInt(values[0]));
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        int i = 1;

        while (!queue.isEmpty() && i < values.length) {
            TreeNode node = queue.poll();

            if (i < values.length && !values[i].equals("null")) {
                node.left = new TreeNode(Integer.parseInt(values[i]));
                queue.offer(node.left);
            }
            i++;

            if (i < values.length && !values[i].equals("null")) {
                node.right = new TreeNode(Integer.parseInt(values[i]));
                queue.offer(node.right);
            }
            i++;
        }

        return root;
    }

    static List<String> output(TreeNode root) {
        List<String> result = new ArrayList<>();
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            TreeNode node = queue.poll();

            if (node == null) {
                result.add("null");
                continue;
            }

            result.add(String.valueOf(node.val));
            queue.offer(node.left);
            queue.offer(node.right);
        }

        int end = result.size() - 1;
        while (end >= 0 && result.get(end).equals("null")) end--;

        return result.subList(0, end + 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine().trim();

        TreeNode root = line.isEmpty() ? null : build(line.split("\\\\s+"));

        Codec codec = new Codec();
        String serialized = codec.serialize(root);
        TreeNode restored = codec.deserialize(serialized);

        System.out.println(output(restored));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

TreeNode* buildTree(vector<string>& v) {
    if (v.empty() || v[0] == "null") return nullptr;

    TreeNode* root = new TreeNode(stoi(v[0]));
    queue<TreeNode*> q;
    q.push(root);

    int i = 1;

    while (!q.empty() && i < (int)v.size()) {
        TreeNode* node = q.front();
        q.pop();

        if (i < (int)v.size() && v[i] != "null") {
            node->left = new TreeNode(stoi(v[i]));
            q.push(node->left);
        }
        i++;

        if (i < (int)v.size() && v[i] != "null") {
            node->right = new TreeNode(stoi(v[i]));
            q.push(node->right);
        }
        i++;
    }

    return root;
}

vector<string> treeOutput(TreeNode* root) {
    vector<string> result;
    queue<TreeNode*> q;
    q.push(root);

    while (!q.empty()) {
        TreeNode* node = q.front();
        q.pop();

        if (!node) {
            result.push_back("null");
            continue;
        }

        result.push_back(to_string(node->val));
        q.push(node->left);
        q.push(node->right);
    }

    while (!result.empty() && result.back() == "null") {
        result.pop_back();
    }

    return result;
}

int main() {
    string line;
    getline(cin, line);

    stringstream ss(line);
    vector<string> values;
    string token;

    while (ss >> token) values.push_back(token);

    TreeNode* root = buildTree(values);

    Codec codec;
    string serialized = codec.serialize(root);
    TreeNode* restored = codec.deserialize(serialized);

    vector<string> result = treeOutput(restored);

    cout << "[";
    for (int i = 0; i < (int)result.size(); i++) {
        if (i) cout << ",";
        cout << result[i];
    }
    cout << "]" << endl;

    return 0;
}`,
    python: `from collections import deque
{{USER_CODE}}

def build_tree(values):
    if not values or values[0] == "null":
        return None

    root = TreeNode(int(values[0]))
    queue = deque([root])
    i = 1

    while queue and i < len(values):
        node = queue.popleft()

        if i < len(values) and values[i] != "null":
            node.left = TreeNode(int(values[i]))
            queue.append(node.left)
        i += 1

        if i < len(values) and values[i] != "null":
            node.right = TreeNode(int(values[i]))
            queue.append(node.right)
        i += 1

    return root

def tree_output(root):
    result = []
    queue = deque([root])

    while queue:
        node = queue.popleft()

        if node is None:
            result.append(None)
            continue

        result.append(node.val)
        queue.append(node.left)
        queue.append(node.right)

    while result and result[-1] is None:
        result.pop()

    return result

if __name__ == "__main__":
    values = input().split() if True else []

    root = build_tree(values)
    codec = Codec()

    serialized = codec.serialize(root)
    restored = codec.deserialize(serialized)

    print(tree_output(restored))`
  },

  testCases: [
    { input: "1 2 3 null null 4 5", expectedOutput: "[1,2,3,null,null,4,5]", isHidden: false },
    { input: "\n", expectedOutput: "[]", isHidden: false },
    { input: "1", expectedOutput: "[1]", isHidden: true },
    { input: "1 null 2 3", expectedOutput: "[1,null,2,3]", isHidden: true }
  ],

  solution: {
    java: `class Codec {
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        serializeNode(root, sb);
        return sb.toString();
    }

    private void serializeNode(TreeNode node, StringBuilder sb) {
        if (node == null) {
            sb.append("#,");
            return;
        }

        sb.append(node.val).append(",");
        serializeNode(node.left, sb);
        serializeNode(node.right, sb);
    }

    public TreeNode deserialize(String data) {
        Queue<String> queue = new LinkedList<>(Arrays.asList(data.split(",")));
        return deserializeNode(queue);
    }

    private TreeNode deserializeNode(Queue<String> queue) {
        String value = queue.poll();

        if (value.equals("#")) return null;

        TreeNode node = new TreeNode(Integer.parseInt(value));
        node.left = deserializeNode(queue);
        node.right = deserializeNode(queue);

        return node;
    }
}`,
    cpp: `class Codec {
    void serializeNode(TreeNode* node, string& data) {
        if (!node) {
            data += "#,";
            return;
        }

        data += to_string(node->val) + ",";
        serializeNode(node->left, data);
        serializeNode(node->right, data);
    }

    TreeNode* deserializeNode(queue<string>& q) {
        string value = q.front();
        q.pop();

        if (value == "#") return nullptr;

        TreeNode* node = new TreeNode(stoi(value));
        node->left = deserializeNode(q);
        node->right = deserializeNode(q);

        return node;
    }

public:
    string serialize(TreeNode* root) {
        string data;
        serializeNode(root, data);
        return data;
    }

    TreeNode* deserialize(string data) {
        queue<string> q;
        stringstream ss(data);
        string token;

        while (getline(ss, token, ',')) {
            if (!token.empty()) q.push(token);
        }

        return deserializeNode(q);
    }
};`,
    python: `from typing import Optional

class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        values = []

        def preorder(node):
            if node is None:
                values.append("#")
                return

            values.append(str(node.val))
            preorder(node.left)
            preorder(node.right)

        preorder(root)
        return ",".join(values)

    def deserialize(self, data: str) -> Optional[TreeNode]:
        values = iter(data.split(","))

        def build():
            value = next(values)

            if value == "#":
                return None

            node = TreeNode(int(value))
            node.left = build()
            node.right = build()

            return node

        return build()`
  },

  explanation: "Use preorder DFS serialization. Store each node value followed by its left and right subtrees, using # to represent null children. During deserialization, read tokens in the same order and recursively reconstruct each node. Time Complexity: O(n). Space Complexity: O(n)."
},



{
  title: "Minimum Window Substring",
  slug: "minimum-window-substring",
  difficulty: "Hard",
  topics: ["Hash Table", "String", "Sliding Window"],

  description: "Given strings s and t, return the minimum window substring of s that contains every character of t, including duplicates. Return an empty string if no such window exists.",

  examples: [
    { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: "BANC is the smallest substring containing A, B and C." },
    { input: 's = "a", t = "a"', output: '"a"', explanation: "The entire string is the minimum window." },
    { input: 's = "a", t = "aa"', output: '""', explanation: "The required characters are not available." }
  ],

  constraints: [
    "1 <= s.length, t.length <= 100000",
    "s and t consist of uppercase and lowercase English letters."
  ],

  hints: [
    "Use a sliding window.",
    "Maintain character frequencies for t.",
    "Shrink the window whenever it contains all required characters."
  ],

  starterCode: {
    java: `class Solution {
    public String minWindow(String s, String t) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        // Your code here
    }
};`,
    python: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        String t = sc.nextLine();

        Solution solution = new Solution();
        System.out.println(solution.minWindow(s, t));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    string s, t;
    getline(cin, s);
    getline(cin, t);

    Solution solution;
    cout << solution.minWindow(s, t) << endl;
    return 0;
}`,
    python: `{{USER_CODE}}

if __name__ == "__main__":
    s = input()
    t = input()

    solution = Solution()
    print(solution.minWindow(s, t))`
  },

  testCases: [
    { input: "ADOBECODEBANC\nABC", expectedOutput: "BANC", isHidden: false },
    { input: "a\na", expectedOutput: "a", isHidden: false },
    { input: "a a",expectedOutput: "a", isHidden: false },
    { input: "aa\naa", expectedOutput: "aa", isHidden: true },
    { input: "ab\nb", expectedOutput: "b", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public String minWindow(String s, String t) {
        if (t.length() > s.length()) return "";

        int[] need = new int[128];

        for (char c : t.toCharArray()) need[c]++;

        int left = 0, start = 0;
        int required = t.length();
        int minLength = Integer.MAX_VALUE;

        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);

            if (need[c] > 0) required--;
            need[c]--;

            while (required == 0) {
                if (right - left + 1 < minLength) {
                    minLength = right - left + 1;
                    start = left;
                }

                char removed = s.charAt(left++);
                need[removed]++;

                if (need[removed] > 0) required++;
            }
        }

        return minLength == Integer.MAX_VALUE
            ? "" : s.substring(start, start + minLength);
    }
}`,
    cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        if (t.size() > s.size()) return "";

        vector<int> need(128, 0);

        for (char c : t) need[c]++;

        int left = 0, start = 0;
        int required = t.size();
        int minLength = INT_MAX;

        for (int right = 0; right < (int)s.size(); right++) {
            char c = s[right];

            if (need[c] > 0) required--;
            need[c]--;

            while (required == 0) {
                if (right - left + 1 < minLength) {
                    minLength = right - left + 1;
                    start = left;
                }

                char removed = s[left++];
                need[removed]++;

                if (need[removed] > 0) required++;
            }
        }

        return minLength == INT_MAX
            ? "" : s.substr(start, minLength);
    }
};`,
    python: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        if len(t) > len(s):
            return ""

        need = [0] * 128

        for c in t:
            need[ord(c)] += 1

        left = 0
        start = 0
        required = len(t)
        min_length = float("inf")

        for right, char in enumerate(s):
            index = ord(char)

            if need[index] > 0:
                required -= 1

            need[index] -= 1

            while required == 0:
                if right - left + 1 < min_length:
                    min_length = right - left + 1
                    start = left

                removed = ord(s[left])
                need[removed] += 1
                left += 1

                if need[removed] > 0:
                    required += 1

        if min_length == float("inf"):
            return ""

        return s[start:start + min_length]`
  },

  explanation: "Use a sliding window and a frequency array. Expand the right boundary until all required characters are present. Then shrink the left boundary while maintaining a valid window, updating the smallest answer. Time Complexity: O(n+m). Space Complexity: O(1) for the fixed character set."
},

{
  title: "Largest Rectangle in Histogram",
  slug: "largest-rectangle-in-histogram",
  difficulty: "Hard",
  topics: ["Array", "Stack", "Monotonic Stack"],

  description: "Given an array of integers heights representing the histogram bar heights, return the area of the largest rectangle that can be formed in the histogram.",

  examples: [
    { input: "heights = [2,1,5,6,2,3]", output: "10", explanation: "The rectangle formed by heights 5 and 6 has area 10." },
    { input: "heights = [2,4]", output: "4", explanation: "The largest rectangle has area 4." }
  ],

  constraints: [
    "1 <= heights.length <= 100000",
    "0 <= heights[i] <= 10000"
  ],

  hints: [
    "Use a monotonic increasing stack.",
    "When a smaller bar appears, calculate the area of taller bars.",
    "The width depends on the previous smaller element."
  ],

  starterCode: {
    java: `class Solution {
    public int largestRectangleArea(int[] heights) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        // Your code here
    }
};`,
    python: `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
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

        int[] heights = new int[n];
        for (int i = 0; i < n; i++) heights[i] = sc.nextInt();

        Solution solution = new Solution();
        System.out.println(solution.largestRectangleArea(heights));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> heights(n);
    for (int i = 0; i < n; i++) cin >> heights[i];

    Solution solution;
    cout << solution.largestRectangleArea(heights) << endl;
    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    heights = list(map(int, input().split()))

    solution = Solution()
    print(solution.largestRectangleArea(heights))`
  },

  testCases: [
    { input: "6\n2 1 5 6 2 3", expectedOutput: "10", isHidden: false },
    { input: "2\n2 4", expectedOutput: "4", isHidden: false },
    { input: "5\n1 1 1 1 1", expectedOutput: "5", isHidden: true },
    { input: "4\n0 0 0 0", expectedOutput: "0", isHidden: true },
    { input: "6\n2 4 4 4 2 1", expectedOutput: "12", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int largestRectangleArea(int[] heights) {
        Stack<Integer> stack = new Stack<>();
        int maxArea = 0;
        int n = heights.length;

        for (int i = 0; i <= n; i++) {
            int current = i == n ? 0 : heights[i];

            while (!stack.isEmpty() &&
                   heights[stack.peek()] > current) {

                int height = heights[stack.pop()];
                int width = stack.isEmpty()
                    ? i : i - stack.peek() - 1;

                maxArea = Math.max(maxArea, height * width);
            }

            stack.push(i);
        }

        return maxArea;
    }
}`,
    cpp: `class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        stack<int> st;
        int maxArea = 0;
        int n = heights.size();

        for (int i = 0; i <= n; i++) {
            int current = (i == n) ? 0 : heights[i];

            while (!st.empty() && heights[st.top()] > current) {
                int height = heights[st.top()];
                st.pop();

                int width = st.empty() ? i : i - st.top() - 1;

                maxArea = max(maxArea, height * width);
            }

            st.push(i);
        }

        return maxArea;
    }
};`,
    python: `from typing import List

class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        stack = []
        max_area = 0
        n = len(heights)

        for i in range(n + 1):
            current = 0 if i == n else heights[i]

            while stack and heights[stack[-1]] > current:
                height = heights[stack.pop()]

                width = i if not stack else i - stack[-1] - 1

                max_area = max(max_area, height * width)

            stack.append(i)

        return max_area`
  },

  explanation: "Use a monotonic increasing stack of indices. When a lower bar is encountered, pop taller bars and calculate their rectangle areas. The popped bar's height is the rectangle height, and the distance between the current index and the new stack top determines its width. Time Complexity: O(n). Space Complexity: O(n)."
},


{
  title: "Edit Distance",
  slug: "edit-distance",
  difficulty: "Hard",
  topics: ["String", "Dynamic Programming"],

  description: "Given two strings word1 and word2, return the minimum number of operations required to convert word1 into word2. You may insert, delete or replace one character in a single operation.",

  examples: [
    { input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "Three operations convert horse into ros." },
    { input: 'word1 = "intention", word2 = "execution"', output: "5", explanation: "Five operations are needed." }
  ],

  constraints: [
    "0 <= word1.length, word2.length <= 500",
    "word1 and word2 consist of lowercase English letters."
  ],

  hints: [
    "Use a two-dimensional DP table.",
    "If characters match, use the diagonal previous state.",
    "Otherwise consider insertion, deletion and replacement."
  ],

  starterCode: {
    java: `class Solution {
    public int minDistance(String word1, String word2) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int minDistance(string word1, string word2) {
        // Your code here
    }
};`,
    python: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        # Your code here
        pass`
  },

  driverCode: {
    java: `import java.util.*;
{{USER_CODE}}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word1 = sc.nextLine();
        String word2 = sc.nextLine();

        Solution solution = new Solution();
        System.out.println(solution.minDistance(word1, word2));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    string word1, word2;
    getline(cin, word1);
    getline(cin, word2);

    Solution solution;
    cout << solution.minDistance(word1, word2) << endl;
    return 0;
}`,
    python: `{{USER_CODE}}

if __name__ == "__main__":
    word1 = input()
    word2 = input()

    solution = Solution()
    print(solution.minDistance(word1, word2))`
  },

  testCases: [
    { input: "horse\nros", expectedOutput: "3", isHidden: false },
    { input: "intention\nexecution", expectedOutput: "5", isHidden: false },
    { input: "\nabc", expectedOutput: "3", isHidden: true },
    { input: "abc\nabc", expectedOutput: "0", isHidden: true },
    { input: "a\nb", expectedOutput: "1", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length();
        int n = word2.length();

        int[][] dp = new int[m + 1][n + 1];

        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(
                        dp[i - 1][j - 1],
                        Math.min(dp[i - 1][j], dp[i][j - 1])
                    );
                }
            }
        }

        return dp[m][n];
    }
}`,
    cpp: `class Solution {
public:
    int minDistance(string word1, string word2) {
        int m = word1.size();
        int n = word2.size();

        vector<vector<int>> dp(m + 1, vector<int>(n + 1));

        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1[i - 1] == word2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + min({
                        dp[i - 1][j - 1],
                        dp[i - 1][j],
                        dp[i][j - 1]
                    });
                }
            }
        }

        return dp[m][n];
    }
};`,
    python: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)

        dp = [[0] * (n + 1) for _ in range(m + 1)]

        for i in range(m + 1):
            dp[i][0] = i

        for j in range(n + 1):
            dp[0][j] = j

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i - 1] == word2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1]
                else:
                    dp[i][j] = 1 + min(
                        dp[i - 1][j - 1],
                        dp[i - 1][j],
                        dp[i][j - 1]
                    )

        return dp[m][n]`
  },

  explanation: "Use dynamic programming where dp[i][j] represents the minimum operations to convert the first i characters of word1 into the first j characters of word2. Matching characters require no operation. Otherwise choose the minimum of insertion, deletion and replacement, adding one operation. Time Complexity: O(m*n). Space Complexity: O(m*n)."
},

 
{
  title: "Burst Balloons",
  slug: "burst-balloons",
  difficulty: "Hard",
  topics: ["Array", "Dynamic Programming"],

  description: "You are given n balloons, each with a number printed on it. Burst balloons to maximize coins. If you burst balloon i, you receive nums[i-1] * nums[i] * nums[i+1] coins. After bursting a balloon, its neighbors become adjacent. Return the maximum coins.",

  examples: [
    { input: "nums = [3,1,5,8]", output: "167", explanation: "The maximum possible coins are 167." },
    { input: "nums = [1,5]", output: "10", explanation: "Bursting both balloons gives 10 coins." }
  ],

  constraints: [
    "1 <= nums.length <= 300",
    "0 <= nums[i] <= 100"
  ],

  hints: [
    "Add virtual balloons with value 1 at both ends.",
    "Think about which balloon is burst last in an interval.",
    "Use interval dynamic programming."
  ],

  starterCode: {
    java: `class Solution {
    public int maxCoins(int[] nums) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int maxCoins(vector<int>& nums) {
        // Your code here
    }
};`,
    python: `class Solution:
    def maxCoins(self, nums: List[int]) -> int:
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
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();

        Solution solution = new Solution();
        System.out.println(solution.maxCoins(nums));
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

    Solution solution;
    cout << solution.maxCoins(nums) << endl;
    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))

    solution = Solution()
    print(solution.maxCoins(nums))`
  },

  testCases: [
    { input: "4\n3 1 5 8", expectedOutput: "167", isHidden: false },
    { input: "2\n1 5", expectedOutput: "10", isHidden: false },
    { input: "1\n5", expectedOutput: "5", isHidden: true },
    { input: "3\n1 1 1", expectedOutput: "3", isHidden: true },
    { input: "3\n2 3 4", expectedOutput: "40", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int maxCoins(int[] nums) {
        int n = nums.length;

        int[] a = new int[n + 2];
        a[0] = 1;
        a[n + 1] = 1;

        for (int i = 0; i < n; i++) {
            a[i + 1] = nums[i];
        }

        int[][] dp = new int[n + 2][n + 2];

        for (int len = 1; len <= n; len++) {
            for (int left = 1; left + len - 1 <= n; left++) {
                int right = left + len - 1;

                for (int last = left; last <= right; last++) {
                    int coins = a[left - 1] * a[last] * a[right + 1]
                        + dp[left][last - 1]
                        + dp[last + 1][right];

                    dp[left][right] = Math.max(dp[left][right], coins);
                }
            }
        }

        return dp[1][n];
    }
}`,
    cpp: `class Solution {
public:
    int maxCoins(vector<int>& nums) {
        int n = nums.size();

        vector<int> a(n + 2, 1);
        for (int i = 0; i < n; i++) a[i + 1] = nums[i];

        vector<vector<int>> dp(n + 2, vector<int>(n + 2, 0));

        for (int len = 1; len <= n; len++) {
            for (int left = 1; left + len - 1 <= n; left++) {
                int right = left + len - 1;

                for (int last = left; last <= right; last++) {
                    int coins = a[left - 1] * a[last] * a[right + 1]
                        + dp[left][last - 1]
                        + dp[last + 1][right];

                    dp[left][right] = max(dp[left][right], coins);
                }
            }
        }

        return dp[1][n];
    }
};`,
    python: `from typing import List

class Solution:
    def maxCoins(self, nums: List[int]) -> int:
        n = len(nums)

        a = [1] + nums + [1]
        dp = [[0] * (n + 2) for _ in range(n + 2)]

        for length in range(1, n + 1):
            for left in range(1, n - length + 2):
                right = left + length - 1

                for last in range(left, right + 1):
                    coins = (
                        a[left - 1] * a[last] * a[right + 1]
                        + dp[left][last - 1]
                        + dp[last + 1][right]
                    )

                    dp[left][right] = max(dp[left][right], coins)

        return dp[1][n]`
  },

  explanation: "Add virtual balloons with value 1 at both ends. Use interval DP where dp[left][right] is the maximum coins obtainable by bursting all balloons in that interval. Choose the balloon that is burst last. Its neighbors are then the fixed boundaries of the interval. Combine the left and right subinterval results. Time Complexity: O(n^3). Space Complexity: O(n^2)."
},

{
  title: "Candy",
  slug: "candy",
  difficulty: "Hard",
  topics: ["Array", "Greedy"],

  description: "There are n children standing in a line. Each child has a rating value. Give candies to the children such that every child gets at least one candy and children with a higher rating get more candies than their adjacent neighbors. Return the minimum number of candies required.",

  examples: [
    { input: "ratings = [1,0,2]", output: "5", explanation: "The distribution [2,1,2] requires 5 candies." },
    { input: "ratings = [1,2,2]", output: "4", explanation: "The distribution [1,2,1] requires 4 candies." }
  ],

  constraints: [
    "n == ratings.length",
    "1 <= n <= 20000",
    "0 <= ratings[i] <= 20000"
  ],

  hints: [
    "Give every child one candy initially.",
    "Make a left-to-right pass for increasing ratings.",
    "Make a right-to-left pass for decreasing ratings."
  ],

  starterCode: {
    java: `class Solution {
    public int candy(int[] ratings) {
        // Your code here
    }
}`,
    cpp: `class Solution {
public:
    int candy(vector<int>& ratings) {
        // Your code here
    }
};`,
    python: `class Solution:
    def candy(self, ratings: List[int]) -> int:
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

        int[] ratings = new int[n];
        for (int i = 0; i < n; i++) ratings[i] = sc.nextInt();

        Solution solution = new Solution();
        System.out.println(solution.candy(ratings));
    }
}`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}

int main() {
    int n;
    cin >> n;

    vector<int> ratings(n);
    for (int i = 0; i < n; i++) cin >> ratings[i];

    Solution solution;
    cout << solution.candy(ratings) << endl;
    return 0;
}`,
    python: `from typing import List
{{USER_CODE}}

if __name__ == "__main__":
    n = int(input())
    ratings = list(map(int, input().split()))

    solution = Solution()
    print(solution.candy(ratings))`
  },

  testCases: [
    { input: "3\n1 0 2", expectedOutput: "5", isHidden: false },
    { input: "3\n1 2 2", expectedOutput: "4", isHidden: false },
    { input: "1\n5", expectedOutput: "1", isHidden: true },
    { input: "5\n1 2 3 4 5", expectedOutput: "15", isHidden: true },
    { input: "5\n5 4 3 2 1", expectedOutput: "15", isHidden: true },
    { input: "4\n1 3 2 2", expectedOutput: "5", isHidden: true }
  ],

  solution: {
    java: `class Solution {
    public int candy(int[] ratings) {
        int n = ratings.length;
        int[] candies = new int[n];

        Arrays.fill(candies, 1);

        for (int i = 1; i < n; i++) {
            if (ratings[i] > ratings[i - 1]) {
                candies[i] = candies[i - 1] + 1;
            }
        }

        for (int i = n - 2; i >= 0; i--) {
            if (ratings[i] > ratings[i + 1]) {
                candies[i] = Math.max(candies[i], candies[i + 1] + 1);
            }
        }

        int total = 0;
        for (int candy : candies) total += candy;

        return total;
    }
}`,
    cpp: `class Solution {
public:
    int candy(vector<int>& ratings) {
        int n = ratings.size();
        vector<int> candies(n, 1);

        for (int i = 1; i < n; i++) {
            if (ratings[i] > ratings[i - 1]) {
                candies[i] = candies[i - 1] + 1;
            }
        }

        for (int i = n - 2; i >= 0; i--) {
            if (ratings[i] > ratings[i + 1]) {
                candies[i] = max(candies[i], candies[i + 1] + 1);
            }
        }

        int total = 0;
        for (int candy : candies) total += candy;

        return total;
    }
};`,
    python: `from typing import List

class Solution:
    def candy(self, ratings: List[int]) -> int:
        n = len(ratings)
        candies = [1] * n

        for i in range(1, n):
            if ratings[i] > ratings[i - 1]:
                candies[i] = candies[i - 1] + 1

        for i in range(n - 2, -1, -1):
            if ratings[i] > ratings[i + 1]:
                candies[i] = max(candies[i], candies[i + 1] + 1)

        return sum(candies)`
  },

  explanation: "Initialize every child with one candy. Traverse left to right and increase candies when a child's rating is higher than the previous child's. Then traverse right to left and ensure every child with a higher rating than the next child has more candies. Take the maximum of both requirements. Time Complexity: O(n). Space Complexity: O(n)."
},

 
  // 16. MAXIMAL RECTANGLE
  {
    title: "Maximal Rectangle",
    slug: "maximal-rectangle",
    difficulty: "Hard",
    topics: ["Array", "Dynamic Programming", "Stack", "Matrix"],
    description:
      "Given a binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.",
    examples: [
      {
        input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
        output: "6",
      },
    ],
    constraints: [
      "rows == matrix.length",
      "cols == matrix[i].length",
      "1 <= rows, cols <= 200",
      "matrix[i][j] is '0' or '1'",
    ],
    hints: [
      "Treat each row as the base of a histogram.",
      "Maintain heights of consecutive 1s column-wise.",
      "Use a monotonic stack to calculate the largest histogram rectangle.",
    ],
    starterCode: {
      java: `class Solution {
    public int maximalRectangle(char[][] matrix) {
        // Write your code here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maximalRectangle(vector<vector<char>>& matrix) {
        // Write your code here
        return 0;
    }
};`,
      python: `class Solution:
    def maximalRectangle(self, matrix: List[List[str]]) -> int:
        # Write your code here
        return 0`,
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt();
        char[][] matrix = new char[m][n];
        for (int i = 0; i < m; i++) {
            String row = sc.next();
            for (int j = 0; j < n; j++) matrix[i][j] = row.charAt(j);
        }
        System.out.println(new Solution().maximalRectangle(matrix));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int m, n;
    cin >> m >> n;
    vector<vector<char>> matrix(m, vector<char>(n));
    for (int i = 0; i < m; i++) {
        string row;
        cin >> row;
        for (int j = 0; j < n; j++) matrix[i][j] = row[j];
    }
    Solution sol;
    cout << sol.maximalRectangle(matrix) << endl;
    return 0;
}`,
      python: `{{USER_CODE}}
m, n = map(int, input().split())
matrix = [list(input().strip()) for _ in range(m)]
print(Solution().maximalRectangle(matrix))`,
    },
    testCases: [
      { input: "4 5\n10100\n10111\n11111\n10010", expectedOutput: "6" },
      { input: "2 2\n11\n11", expectedOutput: "4" },
      { input: "2 3\n000\n000", expectedOutput: "0" },
      { input: "3 4\n1111\n1111\n1111", expectedOutput: "12" },
    ],
    solution: {
      java: `class Solution {
    public int maximalRectangle(char[][] matrix) {
        if (matrix == null || matrix.length == 0) return 0;
        int n = matrix[0].length, ans = 0;
        int[] h = new int[n + 1];

        for (char[] row : matrix) {
            for (int j = 0; j < n; j++)
                h[j] = row[j] == '1' ? h[j] + 1 : 0;

            Stack<Integer> st = new Stack<>();
            for (int j = 0; j <= n; j++) {
                while (!st.isEmpty() && h[st.peek()] > h[j]) {
                    int height = h[st.pop()];
                    int width = st.isEmpty() ? j : j - st.peek() - 1;
                    ans = Math.max(ans, height * width);
                }
                st.push(j);
            }
        }
        return ans;
    }
}`,
      cpp: `class Solution {
public:
    int maximalRectangle(vector<vector<char>>& matrix) {
        if (matrix.empty()) return 0;
        int n = matrix[0].size(), ans = 0;
        vector<int> h(n + 1, 0);

        for (auto& row : matrix) {
            for (int j = 0; j < n; j++)
                h[j] = row[j] == '1' ? h[j] + 1 : 0;

            stack<int> st;
            for (int j = 0; j <= n; j++) {
                while (!st.empty() && h[st.top()] > h[j]) {
                    int height = h[st.top()];
                    st.pop();
                    int width = st.empty() ? j : j - st.top() - 1;
                    ans = max(ans, height * width);
                }
                st.push(j);
            }
        }
        return ans;
    }
};`,
      python: `class Solution:
    def maximalRectangle(self, matrix: List[List[str]]) -> int:
        if not matrix:
            return 0
        n = len(matrix[0])
        heights = [0] * (n + 1)
        ans = 0

        for row in matrix:
            for j in range(n):
                heights[j] = heights[j] + 1 if row[j] == '1' else 0

            stack = []
            for j in range(n + 1):
                while stack and heights[stack[-1]] > heights[j]:
                    height = heights[stack.pop()]
                    width = j if not stack else j - stack[-1] - 1
                    ans = max(ans, height * width)
                stack.append(j)

        return ans`,
    },
    explanation:
      "For every row, update the height of consecutive 1s in each column. This creates a histogram. A monotonic increasing stack calculates the largest rectangle in that histogram. The maximum across all rows is the answer. Time complexity: O(rows × cols).",
  },

  // 17. BASIC CALCULATOR
  {
    title: "Basic Calculator",
    slug: "basic-calculator",
    difficulty: "Hard",
    topics: ["Math", "String", "Stack", "Recursion"],
    description:
      "Given a string s representing a valid mathematical expression, implement a basic calculator to evaluate it. The expression contains digits, spaces, plus signs, minus signs and parentheses.",
    examples: [
      { input: 's = "1 + 1"', output: "2" },
      { input: 's = " 2-1 + 2 "', output: "3" },
      { input: 's = "(1+(4+5+2)-3)+(6+8)"', output: "23" },
    ],
    constraints: [
      "1 <= s.length <= 300000",
      "s consists of digits, '+', '-', '(', ')', and spaces.",
      "s represents a valid expression.",
    ],
    hints: [
      "Keep track of the current sign.",
      "When encountering an opening parenthesis, save the previous result and sign.",
      "When encountering a closing parenthesis, combine the current result with the saved values.",
    ],
    starterCode: {
      java: `class Solution {
    public int calculate(String s) {
        // Write your code here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int calculate(string s) {
        // Write your code here
        return 0;
    }
};`,
      python: `class Solution:
    def calculate(self, s: str) -> int:
        # Write your code here
        return 0`,
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(new Solution().calculate(s));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    string s;
    getline(cin, s);
    Solution sol;
    cout << sol.calculate(s) << endl;
    return 0;
}`,
      python: `{{USER_CODE}}
s = input()
print(Solution().calculate(s))`,
    },
    testCases: [
      { input: "1 + 1", expectedOutput: "2" },
      { input: " 2-1 + 2 ", expectedOutput: "3" },
      { input: "(1+(4+5+2)-3)+(6+8)", expectedOutput: "23" },
      { input: "1-(     -2)", expectedOutput: "3" },
      { input: "2147483647", expectedOutput: "2147483647" },
    ],
    solution: {
      java: `class Solution {
    public int calculate(String s) {
        int result = 0, number = 0, sign = 1;
        Stack<Integer> stack = new Stack<>();

        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);

            if (Character.isDigit(c)) {
                number = number * 10 + (c - '0');
            } else if (c == '+') {
                result += sign * number;
                number = 0;
                sign = 1;
            } else if (c == '-') {
                result += sign * number;
                number = 0;
                sign = -1;
            } else if (c == '(') {
                stack.push(result);
                stack.push(sign);
                result = 0;
                sign = 1;
            } else if (c == ')') {
                result += sign * number;
                number = 0;
                result *= stack.pop();
                result += stack.pop();
            }
        }
        return result + sign * number;
    }
}`,
      cpp: `class Solution {
public:
    int calculate(string s) {
        long long result = 0, number = 0;
        int sign = 1;
        stack<long long> st;

        for (char c : s) {
            if (isdigit(c)) {
                number = number * 10 + (c - '0');
            } else if (c == '+') {
                result += sign * number;
                number = 0;
                sign = 1;
            } else if (c == '-') {
                result += sign * number;
                number = 0;
                sign = -1;
            } else if (c == '(') {
                st.push(result);
                st.push(sign);
                result = 0;
                sign = 1;
            } else if (c == ')') {
                result += sign * number;
                number = 0;
                result *= st.top(); st.pop();
                result += st.top(); st.pop();
            }
        }
        return (int)(result + sign * number);
    }
};`,
      python: `class Solution:
    def calculate(self, s: str) -> int:
        result = 0
        number = 0
        sign = 1
        stack = []

        for c in s:
            if c.isdigit():
                number = number * 10 + int(c)
            elif c == '+':
                result += sign * number
                number = 0
                sign = 1
            elif c == '-':
                result += sign * number
                number = 0
                sign = -1
            elif c == '(':
                stack.append(result)
                stack.append(sign)
                result = 0
                sign = 1
            elif c == ')':
                result += sign * number
                number = 0
                result *= stack.pop()
                result += stack.pop()

        return result + sign * number`,
    },
    explanation:
      "Process the expression from left to right. Track the current result, number and sign. On an opening parenthesis, save the current result and sign. On a closing parenthesis, evaluate the current group and combine it with the saved values. Time complexity: O(n).",
  },

  // 18. FIND MEDIAN FROM DATA STREAM
  {
    title: "Find Median from Data Stream",
    slug: "find-median-from-data-stream",
    difficulty: "Hard",
    topics: ["Two Heaps", "Design", "Sorting", "Data Stream"],
    description:
      "Design a data structure that supports adding integers from a data stream and finding the median of all elements added so far.",
    examples: [
      {
        input: "nums = [1, 2, 3]",
        output: "[1.0, 1.5, 2.0]",
      },
    ],
    constraints: [
      "-100000 <= num <= 100000",
      "There will be at least one element before finding the median.",
      "At most 50000 calls will be made.",
    ],
    hints: [
      "Use two heaps.",
      "Keep the lower half in a max heap and the upper half in a min heap.",
      "Balance the heaps after each insertion.",
    ],
    starterCode: {
      java: `class MedianFinder {
    public MedianFinder() {}

    public void addNum(int num) {
        // Write your code here
    }

    public double findMedian() {
        // Write your code here
        return 0.0;
    }
}`,
      cpp: `class MedianFinder {
public:
    MedianFinder() {}

    void addNum(int num) {
        // Write your code here
    }

    double findMedian() {
        // Write your code here
        return 0.0;
    }
};`,
      python: `class MedianFinder:
    def __init__(self):
        pass

    def addNum(self, num: int) -> None:
        # Write your code here
        pass

    def findMedian(self) -> float:
        # Write your code here
        return 0.0`,
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        MedianFinder mf = new MedianFinder();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            mf.addNum(sc.nextInt());
            if (i > 0) out.append(" ");
            out.append(String.format(Locale.US, "%.1f", mf.findMedian()));
        }
        System.out.println(out);
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    MedianFinder mf;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        mf.addNum(x);
        if (i) cout << " ";
        cout << fixed << setprecision(1) << mf.findMedian();
    }
    cout << endl;
    return 0;
}`,
      python: `{{USER_CODE}}
n = int(input())
mf = MedianFinder()
results = []
for x in map(int, input().split()):
    mf.addNum(x)
    results.append(f"{mf.findMedian():.1f}")
print(" ".join(results))`,
    },
    testCases: [
      { input: "3\n1 2 3", expectedOutput: "1.0 1.5 2.0" },
      { input: "4\n2 3 4 5", expectedOutput: "2.0 2.5 3.0 3.5" },
      { input: "5\n5 4 3 2 1", expectedOutput: "5.0 4.5 4.0 3.5 3.0" },
    ],
    solution: {
      java: `class MedianFinder {
    private PriorityQueue<Integer> small =
        new PriorityQueue<>(Collections.reverseOrder());
    private PriorityQueue<Integer> large = new PriorityQueue<>();

    public MedianFinder() {}

    public void addNum(int num) {
        small.offer(num);
        large.offer(small.poll());

        if (large.size() > small.size())
            small.offer(large.poll());
    }

    public double findMedian() {
        if (small.size() > large.size())
            return small.peek();
        return ((double) small.peek() + large.peek()) / 2.0;
    }
}`,
      cpp: `class MedianFinder {
    priority_queue<int> small;
    priority_queue<int, vector<int>, greater<int>> large;

public:
    MedianFinder() {}

    void addNum(int num) {
        small.push(num);
        large.push(small.top());
        small.pop();

        if (large.size() > small.size()) {
            small.push(large.top());
            large.pop();
        }
    }

    double findMedian() {
        if (small.size() > large.size())
            return small.top();
        return ((double)small.top() + large.top()) / 2.0;
    }
};`,
      python: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []
        self.large = []

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))

        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2.0`,
    },
    explanation:
      "Maintain two heaps: a max heap for the smaller half and a min heap for the larger half. Keep their sizes equal or let the smaller-half heap contain one extra element. The median is then available from the heap tops in O(1). Insertion takes O(log n).",
  },

  // 19. PALINDROME PAIRS
  {
    title: "Palindrome Pairs",
    slug: "palindrome-pairs",
    difficulty: "Hard",
    topics: ["Array", "Hash Table", "String", "Trie"],
    description:
      "Given a list of unique words, find all pairs of distinct indices (i, j) such that the concatenation of words[i] and words[j] forms a palindrome.",
    examples: [
      {
        input: 'words = ["abcd","dcba","lls","s","sssll"]',
        output: "[[0,1],[1,0],[2,4],[3,2]]",
      },
    ],
    constraints: [
      "1 <= words.length <= 5000",
      "0 <= words[i].length <= 300",
      "words[i] consists of lowercase English letters.",
      "All words are unique.",
    ],
    hints: [
      "A concatenation is a palindrome if its two parts satisfy specific palindrome conditions.",
      "For a simpler baseline, check every ordered pair of distinct words.",
      "Use a hash map and split-based checks for an optimized solution.",
    ],
    starterCode: {
      java: `class Solution {
    public List<List<Integer>> palindromePairs(String[] words) {
        // Write your code here
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> palindromePairs(vector<string>& words) {
        // Write your code here
        return {};
    }
};`,
      python: `class Solution:
    def palindromePairs(self, words: List[str]) -> List[List[int]]:
        # Write your code here
        return []`,
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        List<List<Integer>> result = new Solution().palindromePairs(words);
        result.sort((a,b) -> a.get(0).equals(b.get(0))
            ? a.get(1)-b.get(1) : a.get(0)-b.get(0));
        StringBuilder out = new StringBuilder("[");
        for (int i = 0; i < result.size(); i++) {
            if (i > 0) out.append(",");
            out.append("[").append(result.get(i).get(0))
               .append(",").append(result.get(i).get(1)).append("]");
        }
        System.out.println(out.append("]"));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    Solution sol;
    auto ans = sol.palindromePairs(words);
    sort(ans.begin(), ans.end());
    cout << "[";
    for (int i = 0; i < (int)ans.size(); i++) {
        if (i) cout << ",";
        cout << "[" << ans[i][0] << "," << ans[i][1] << "]";
    }
    cout << "]" << endl;
    return 0;
}`,
      python: `{{USER_CODE}}
n = int(input())
words = [input().strip() for _ in range(n)]
result = sorted(Solution().palindromePairs(words))
print("[" + ",".join("[" + str(a) + "," + str(b) + "]" for a, b in result) + "]")`,
    },
    testCases: [
      {
        input: "5\nabcd\ndcba\nlls\ns\nsssll",
        expectedOutput: "[[0,1],[1,0],[2,4],[3,2]]",
      },
      {
        input: "3\nbat\ntab\ncat",
        expectedOutput: "[[0,1],[1,0]]",
      },
      {
        input: "2\nab\nba",
        expectedOutput: "[[0,1],[1,0]]",
      },
    ],
    solution: {
      java: `class Solution {
    private boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }

    public List<List<Integer>> palindromePairs(String[] words) {
        List<List<Integer>> ans = new ArrayList<>();
        for (int i = 0; i < words.length; i++) {
            for (int j = 0; j < words.length; j++) {
                if (i == j) continue;
                if (isPalindrome(words[i] + words[j]))
                    ans.add(Arrays.asList(i, j));
            }
        }
        return ans;
    }
}`,
      cpp: `class Solution {
    bool isPalindrome(const string& s) {
        int l = 0, r = (int)s.size() - 1;
        while (l < r) {
            if (s[l++] != s[r--]) return false;
        }
        return true;
    }

public:
    vector<vector<int>> palindromePairs(vector<string>& words) {
        vector<vector<int>> ans;
        for (int i = 0; i < (int)words.size(); i++) {
            for (int j = 0; j < (int)words.size(); j++) {
                if (i == j) continue;
                if (isPalindrome(words[i] + words[j]))
                    ans.push_back({i, j});
            }
        }
        return ans;
    }
};`,
      python: `class Solution:
    def palindromePairs(self, words: List[str]) -> List[List[int]]:
        def is_palindrome(s):
            return s == s[::-1]

        ans = []
        for i in range(len(words)):
            for j in range(len(words)):
                if i != j and is_palindrome(words[i] + words[j]):
                    ans.append([i, j])
        return ans`,
    },
    explanation:
      "Check every ordered pair of different indices. Join the two words and test whether the result reads the same forward and backward. Sort the resulting pairs in the driver so output is deterministic. This straightforward solution is O(n² × L), where L is the maximum combined word length.",
  },

  // 20. CRITICAL CONNECTIONS IN A NETWORK
  {
    title: "Critical Connections in a Network",
    slug: "critical-connections-in-a-network",
    difficulty: "Hard",
    topics: ["Graph", "Depth First Search", "Bridge", "Tarjan Algorithm"],
    description:
      "There are n servers numbered from 0 to n-1 connected by network cables. A connection is critical if removing it makes some servers unable to reach each other. Return all critical connections.",
    examples: [
      {
        input: "n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]",
        output: "[[1,3]]",
      },
    ],
    constraints: [
      "2 <= n <= 100000",
      "n - 1 <= connections.length <= 100000",
      "0 <= a, b < n",
      "a != b",
      "There are no repeated connections.",
    ],
    hints: [
      "Use DFS discovery times.",
      "Track the lowest discovery time reachable from each node.",
      "An edge is a bridge when the child cannot reach the parent or an earlier ancestor using a back edge.",
    ],
    starterCode: {
      java: `class Solution {
    public List<List<Integer>> criticalConnections(
        int n, List<List<Integer>> connections) {
        // Write your code here
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> criticalConnections(
        int n, vector<vector<int>>& connections) {
        // Write your code here
        return {};
    }
};`,
      python: `class Solution:
    def criticalConnections(self, n: int, connections: List[List[int]]) -> List[List[int]]:
        # Write your code here
        return []`,
    },
    driverCode: {
      java: `import java.util.*;
{{USER_CODE}}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Integer>> edges = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            int u = sc.nextInt(), v = sc.nextInt();
            edges.add(Arrays.asList(u, v));
        }
        List<List<Integer>> ans =
            new Solution().criticalConnections(n, edges);
        for (List<Integer> e : ans) Collections.sort(e);
        ans.sort((a,b) -> a.get(0).equals(b.get(0))
            ? a.get(1)-b.get(1) : a.get(0)-b.get(0));
        StringBuilder out = new StringBuilder("[");
        for (int i = 0; i < ans.size(); i++) {
            if (i > 0) out.append(",");
            out.append("[").append(ans.get(i).get(0))
               .append(",").append(ans.get(i).get(1)).append("]");
        }
        System.out.println(out.append("]"));
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
{{USER_CODE}}
int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> edges(m, vector<int>(2));
    for (auto& e : edges) cin >> e[0] >> e[1];
    Solution sol;
    auto ans = sol.criticalConnections(n, edges);
    for (auto& e : ans) sort(e.begin(), e.end());
    sort(ans.begin(), ans.end());
    cout << "[";
    for (int i = 0; i < (int)ans.size(); i++) {
        if (i) cout << ",";
        cout << "[" << ans[i][0] << "," << ans[i][1] << "]";
    }
    cout << "]" << endl;
    return 0;
}`,
      python: `{{USER_CODE}}
n, m = map(int, input().split())
edges = [list(map(int, input().split())) for _ in range(m)]
ans = sorted([sorted(e) for e in Solution().criticalConnections(n, edges)])
print("[" + ",".join("[" + str(e[0]) + "," + str(e[1]) + "]" for e in ans) + "]")`,
    },
    testCases: [
      {
        input: "4 4\n0 1\n1 2\n2 0\n1 3",
        expectedOutput: "[[1,3]]",
      },
      {
        input: "2 1\n0 1",
        expectedOutput: "[[0,1]]",
      },
      {
        input: "4 4\n0 1\n1 2\n2 3\n3 0",
        expectedOutput: "[]",
      },
    ],
    solution: {
      java: `class Solution {
    private List<List<Integer>> graph;
    private int[] disc, low;
    private int time;
    private List<List<Integer>> bridges;

    private void dfs(int u, int parent) {
        disc[u] = low[u] = ++time;

        for (int v : graph.get(u)) {
            if (v == parent) continue;

            if (disc[v] == 0) {
                dfs(v, u);
                low[u] = Math.min(low[u], low[v]);

                if (low[v] > disc[u])
                    bridges.add(Arrays.asList(u, v));
            } else {
                low[u] = Math.min(low[u], disc[v]);
            }
        }
    }

    public List<List<Integer>> criticalConnections(
        int n, List<List<Integer>> connections) {
        graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        for (List<Integer> e : connections) {
            int u = e.get(0), v = e.get(1);
            graph.get(u).add(v);
            graph.get(v).add(u);
        }

        disc = new int[n];
        low = new int[n];
        time = 0;
        bridges = new ArrayList<>();

        for (int i = 0; i < n; i++)
            if (disc[i] == 0) dfs(i, -1);

        return bridges;
    }
}`,
      cpp: `class Solution {
    vector<vector<int>> graph;
    vector<int> disc, low;
    vector<vector<int>> bridges;
    int timer = 0;

    void dfs(int u, int parent) {
        disc[u] = low[u] = ++timer;

        for (int v : graph[u]) {
            if (v == parent) continue;

            if (!disc[v]) {
                dfs(v, u);
                low[u] = min(low[u], low[v]);

                if (low[v] > disc[u])
                    bridges.push_back({u, v});
            } else {
                low[u] = min(low[u], disc[v]);
            }
        }
    }

public:
    vector<vector<int>> criticalConnections(
        int n, vector<vector<int>>& connections) {
        graph.assign(n, {});
        for (auto& e : connections) {
            graph[e[0]].push_back(e[1]);
            graph[e[1]].push_back(e[0]);
        }

        disc.assign(n, 0);
        low.assign(n, 0);
        bridges.clear();
        timer = 0;

        for (int i = 0; i < n; i++)
            if (!disc[i]) dfs(i, -1);

        return bridges;
    }
};`,
      python: `class Solution:
    def criticalConnections(self, n: int, connections: List[List[int]]) -> List[List[int]]:
        graph = [[] for _ in range(n)]
        for u, v in connections:
            graph[u].append(v)
            graph[v].append(u)

        disc = [0] * n
        low = [0] * n
        bridges = []
        timer = 0

        def dfs(u, parent):
            nonlocal timer
            timer += 1
            disc[u] = low[u] = timer

            for v in graph[u]:
                if v == parent:
                    continue
                if disc[v] == 0:
                    dfs(v, u)
                    low[u] = min(low[u], low[v])
                    if low[v] > disc[u]:
                        bridges.append([u, v])
                else:
                    low[u] = min(low[u], disc[v])

        for i in range(n):
            if disc[i] == 0:
                dfs(i, -1)

        return bridges`,
    },
    explanation:
      "Tarjan's bridge-finding algorithm uses discovery time and low-link values. For a DFS tree edge u-v, if low[v] is greater than disc[u], there is no alternate path from v's subtree to u or an earlier node, so that edge is a bridge. Time complexity: O(V + E).",
  },

];


export default hardProblems;
