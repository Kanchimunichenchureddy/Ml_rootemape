
import fs from 'fs';

const content = fs.readFileSync('src/constants.ts', 'utf8');
// This is a bit hacky but should work for a quick check
const subTopicMatches = content.matchAll(/id:\s*'([^']+)',\s*title:\s*'([^']+)'/g);

for (const match of subTopicMatches) {
  const id = match[1];
  const startIndex = match.index;
  const nextSubTopicIndex = content.indexOf('id:', startIndex + 1);
  const subTopicContent = nextSubTopicIndex === -1 ? content.substring(startIndex) : content.substring(startIndex, nextSubTopicIndex);
  
  if (id !== 'intro' && id !== 'math' && id !== 'programming' && id !== 'data-prep' && id !== 'supervised' && id !== 'unsupervised' && id !== 'evaluation' && id !== 'deep-learning' && id !== 'advanced') {
    if (!subTopicContent.includes('quiz:')) {
      console.log(`Subtopic ${id} is missing a quiz!`);
    }
    if (!subTopicContent.includes('tasks:')) {
      console.log(`Subtopic ${id} is missing tasks!`);
    }
    if (!subTopicContent.includes('project:')) {
      console.log(`Subtopic ${id} is missing a project!`);
    }
  }
}
