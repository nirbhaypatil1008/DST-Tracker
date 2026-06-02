const db = require('../src/db');

async function seed() {
  try {
    // Insert categories
    const categories = ['Arrays','Strings','Linked List','Stack','Queue','Trees','Graphs','Dynamic Programming','Greedy','Backtracking'];
    for (const name of categories) {
      await db.query('INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING', [name]);
    }

    // Insert sample problem
    const cat = await db.query('SELECT id FROM categories WHERE name = $1 LIMIT 1', ['Arrays']);
    const category_id = cat.rows[0] ? cat.rows[0].id : null;

    await db.query(
      `INSERT INTO problems (title, difficulty, category_id, description, constraints, examples, solution, time_complexity, space_complexity)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT DO NOTHING`,
      [
        'Two Sum',
        'Easy',
        category_id,
        'Given an array of integers, return indices of the two numbers such that they add up to a specific target.',
        '2 <= nums.length <= 10^4',
        'Input: nums = [2,7,11,15], target = 9; Output: [0,1]',
        'Use a hashmap to find complement in one pass.',
        'O(n)',
        'O(n)'
      ]
    );

    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
