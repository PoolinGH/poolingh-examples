// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// REQUESTS

// Purpose: retrieve the list of repositories with over 100,000 stars with one client.

let request = new GitHubApiRequest(
  'https://api.github.com/search/repositories?q=stars:>=100000', // Query
  {}, // Options
  (result) => {
    console.log(JSON.stringify(result.data, null, 4));
    queue.stop();
  }, // Callback
);

// CLIENTS

let client = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/1-one-client-one-request-ok',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client],
  5, // Maximum of 5 errors per request.
  5, // Maximum of 5 errors in total.
  './logs/1-one-client-one-request-ok',
);

// PROCESS

let main = () => {
  queue.push(request);
  queue.start();
};

main();
