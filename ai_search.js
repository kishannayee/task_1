const fs = require("fs");
const path = require("path");
const OpenAI = require("openai");

// Load courses data from courses.json
const coursesPath = path.join(__dirname, "courses.json");
const coursesData = JSON.parse(fs.readFileSync(coursesPath, "utf-8"));

/**
 * Perform AI-powered search on courses data (mock implementation for demo).
 * @param {string} query - The search query string.
 * @returns {Promise<Array>} - Array of matched courses.
 */
async function searchCourses(query) {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const lowerQuery = query.toLowerCase();

  // Simple keyword-based matching (simulating AI search)
  const matchedCourses = coursesData.filter(course => {
    const title = course.title.toLowerCase();
    const description = course.description.toLowerCase();
    const topics = course.topics.map(t => t.toLowerCase());

    return title.includes(lowerQuery) ||
           description.includes(lowerQuery) ||
           topics.some(topic => topic.includes(lowerQuery)) ||
           course.level.toLowerCase().includes(lowerQuery) ||
           course.instructor.toLowerCase().includes(lowerQuery);
  });

  // If no exact matches, try partial matches
  if (matchedCourses.length === 0) {
    const partialMatches = coursesData.filter(course => {
      const words = lowerQuery.split(' ');
      return words.some(word =>
        course.title.toLowerCase().includes(word) ||
        course.description.toLowerCase().includes(word) ||
        course.topics.some(topic => topic.toLowerCase().includes(word))
      );
    });
    return partialMatches.slice(0, 3); // Return up to 3 partial matches
  }

  return matchedCourses;
}

module.exports = { searchCourses };
