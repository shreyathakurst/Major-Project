export const MOCK_TOPICS = [
    {
      id: '1',
      name: 'Introduction to Algorithms',
      description: 'Basic concepts and complexity analysis',
      subtopics: ['Big O Notation', 'Time Complexity', 'Space Complexity'],
    },
    {
      id: '2',
      name: 'Data Structures',
      description: 'Arrays, Linked Lists, Stacks, Queues',
      subtopics: ['Arrays', 'Linked Lists', 'Stacks', 'Queues'],
    },
    {
      id: '3',
      name: 'Sorting Algorithms',
      description: 'Quick Sort, Merge Sort, Heap Sort',
      subtopics: ['Quick Sort', 'Merge Sort', 'Heap Sort', 'Bubble Sort'],
    },
    {
      id: '4',
      name: 'Graph Theory',
      description: 'BFS, DFS, Dijkstra, MST',
      subtopics: ['Graph Representation', 'BFS', 'DFS', 'Dijkstra'],
    },
    {
      id: '5',
      name: 'Dynamic Programming',
      description: 'Memoization and tabulation',
      subtopics: ['Memoization', 'Tabulation', 'LCS', 'Knapsack'],
    },
  ]
  
  export const MOCK_FLASHCARDS = [
    {
      id: '1',
      topicId: '1',
      question: 'What is Big O notation?',
      answer: 'Big O notation describes the worst-case time complexity of an algorithm',
      difficulty: 'easy',
    },
    {
      id: '2',
      topicId: '1',
      question: 'What is the difference between O(n) and O(n²)?',
      answer: 'O(n) is linear time - grows proportionally; O(n²) is quadratic - grows exponentially',
      difficulty: 'medium',
    },
    {
      id: '3',
      topicId: '2',
      question: 'What is the time complexity of array access?',
      answer: 'O(1) - constant time, because arrays support random access',
      difficulty: 'easy',
    },
    {
      id: '4',
      topicId: '2',
      question: 'Advantage of Linked List over Array?',
      answer: 'O(1) insertion/deletion at known position; no need for contiguous memory',
      difficulty: 'medium',
    },
  ]
  
  export const MOCK_QUIZ = [
    {
      id: '1',
      question: 'What is the time complexity of Binary Search?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correct: 1,
      explanation: 'Binary Search divides the search space in half each iteration',
    },
    {
      id: '2',
      question: 'Which sorting algorithm is fastest on average?',
      options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
      correct: 1,
      explanation: 'Quick Sort has average O(n log n) time complexity',
    },
    {
      id: '3',
      question: 'What is a hash collision?',
      options: ['Two keys hash to same value', 'Memory overflow', 'Data duplication', 'Network error'],
      correct: 0,
      explanation: 'Hash collision occurs when two different keys produce the same hash value',
    },
  ]
  