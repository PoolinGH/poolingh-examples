// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// Purpose: list all the 40k repositories with at least 1,000 stars despite the GitHub Search API’s 1,000-result limit per query.
// Details: To overcome the GitHub Search API's restriction of 1,000 results per query, the search space is pre-analyzed and progressively divided into smaller consecutive sub-ranges, each represented by a child subquery that stays within the limit (fewer than 1,000 total results, 100 per page). While the primary criterion remains unchanged, the number of stars in this case, a secondary "proxy" criterion, in this case, the repository size, is used to efficiently partition the space without altering the main criterion. The process follows a binary-tree logic where a query representing a range exceeds the 1,000-result limit is subdivided until each child query represents consecutive ranges that each retrieve fewer than 1,000 results. This logic ensures a complete coverage of all repositories.
// More information: https://docs.github.com/en/rest/search/search?apiVersion=2022-11-28#about-search, https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api?apiVersion=2022-11-28

// CLIENTS

let client1 = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/10-ranges',
);

let client2 = new GitHubApiClient(
  process.env.GH_TOKEN_2,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/10-ranges',
);

let client3 = new GitHubApiClient(
  process.env.GH_TOKEN_3,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/10-ranges',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client1, client2, client3],
  5, // Maximum of 5 errors per request.
  1000, // Maximum of 1,000 errors in total.
  './logs/10-ranges',
);

// PROCESS

let main = () => {
  queue.start();

  let expected_count = 0;
  let actual_count = 0;

  let start = (min, max) => {
    const query = `size:${min}..${max} stars:>=1000`;
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}`;
    queue.push(
      new GitHubApiRequest(url, {}, (result) => {
        expected_count = result.data.total_count; // Upper bound set.
        range(min, max); // Iteration start.
      }),
    );
  };

  let range = (min, max) => {
    const query = `size:${min}..${max} stars:>=1000`;
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}`;
    queue.push(
      new GitHubApiRequest(url, {}, (result) => {
        const count = result.data.total_count;
        if (count === 0) {
          // No result, range skipped.
          console.log(`range ${min}..${max} => 0 result`);
        } else if (min === max) {
          // Same bounds, range kept because indivisible.
          actual_count += count;
          console.log(`range ${min}..${max} => ${count} results, OK`);
        } else if (count <= 1000) {
          // Different bounds and results less than threshold, range kept.
          actual_count += count;
          console.log(`range ${min}..${max} => ${count} results, OK`);
        } else {
          // Range divisible, split in two.
          const mid = Math.floor((min + max) / 2);
          range(min, mid);
          range(mid + 1, max);
          console.log(`range ${min}..${max} => ${count} results, KO`);
        }
        if (actual_count >= expected_count) {
          // All repositories covered by ranges.
          stop();
        }
      }),
    );
  };

  let stop = () => {
    queue.stop();
    console.log(
      `Total= ${actual_count}/${expected_count} repositories considered`,
    );
  };

  start(500, 1000000); // 500 KB .. 1 GB, as the repository size range, the "proxy" criterion.
};

main();
