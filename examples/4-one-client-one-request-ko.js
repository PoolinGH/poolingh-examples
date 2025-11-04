// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// REQUESTS

// Purpose: retrieve the list of contributors from the Linux repository with one client.

let request = new GitHubApiRequest(
  'http://api.github.com/repos/torvalds/linux/contributors', // Query
  {}, // Options
  (result) => {
    console.log(JSON.stringify(result.data, null, 4));
  }, // Callback
);

// CLIENTS

let client = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/4-one-client-one-request-ko',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client],
  5, // Maximum of 5 errors per request.
  5, // Maximum of 5 errors in total.
  './logs/4-one-client-one-request-ko',
);

// PROCESS

let main = () => {
  queue.push(request);
  queue.start();
  setTimeout(() => {
    queue.stop();
  }, 10000);
};

main();
