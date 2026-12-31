// From zero to interview-ready in 8 weeks. plan.html is made from this file.
// lessons: [course, first lesson, last lesson]. For machine learning only the lessons marked true in courses.js.
// practise: [page, name of the link]. quiz: the courses to test at the end of the week.
module.exports = [
  { title: 'Python, part 1', lessons: [['python', 1, 12]],
    build: 'A program that reads a text file and shows its 10 most common words. Save the result as JSON.',
    practise: [['python.html', 'Python questions, basic'], ['code.html', 'What does Python print?']], quiz: ['python'] },
  { title: 'Python, part 2, and SQL', lessons: [['python', 13, 17], ['sql', 1, 10]],
    build: 'Save short texts in an SQLite database. Search them from Python, and write three tests with pytest.',
    practise: [['databases.html', 'Database questions, basic'], ['code.html', 'Write SQL']], quiz: ['python', 'sql'] },
  { title: 'FastAPI', lessons: [['fastapi', 1, 13]],
    build: 'Turn your search into an API with login, clear errors and tests. Call it from a small React page.',
    practise: [['fastapi.html', 'FastAPI questions'], ['general.html', 'General: HTTP, login, REST']], quiz: ['fastapi'] },
  { title: 'Machine learning basics, and how RAG starts', lessons: [['machinelearning', 1, 16], ['rag', 1, 5]],
    build: 'Write 20 questions with the right text for each one. Count how often your search finds it. This number is your start.',
    practise: [['machinelearning.html', 'Machine learning questions, basic'], ['ai.html', 'AI questions, basic']], quiz: ['machinelearning'] },
  { title: 'RAG', lessons: [['rag', 6, 18]],
    build: 'Project 1: an API that takes PDF and text files and answers questions from them. Every answer names its source.',
    practise: [['ai.html', 'AI questions about RAG'], ['asked.html', 'Really asked: AI']], quiz: ['rag'] },
  { title: 'AI engineer, part 1', lessons: [['aiengineer', 1, 13]],
    build: 'Give project 1 a chat in React: streaming, memory, a stop button and one tool. The API key stays on the server.',
    practise: [['ai.html', 'AI questions, medium'], ['practice.html', 'Mock interview: AI, 5 questions']], quiz: ['aiengineer'] },
  { title: 'AI engineer, part 2, and the start of AWS', lessons: [['aiengineer', 14, 20], ['aws', 1, 8]],
    build: 'Test project 1 with 50 questions, repair the three worst mistakes and test again. Then set an AWS budget and save the files in S3.',
    practise: [['ai.html', 'AI questions, hard'], ['aws.html', 'AWS questions, basic']], quiz: ['aiengineer', 'aws'] },
  { title: 'AWS, and the interview', lessons: [['aws', 9, 18]],
    build: 'Put project 1 online with Docker. Write a page about it: the problem, your choices, your numbers and what you would do next.',
    practise: [['aws.html', 'AWS questions'], ['practice.html', 'One mock interview each day'], ['general.html', 'Talk about your project']], quiz: ['aws', ''] },
];
