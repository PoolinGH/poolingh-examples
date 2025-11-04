// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// REQUESTS

// Purpose: retrieve some data from unknown repositories with several clients and a maximum of failures in the queue.

let request1 = new GitHubApiRequest(
  'https://api.github.com/repos/a/a', // Query
  {}, // Options
  (result) => {
    console.log(JSON.stringify(result, null, 4));
  }, // Callback
);

let request2 = new GitHubApiRequest(
  'https://api.github.com/repos/b/b', // Query
  {}, // Options
  (result) => {
    console.log(JSON.stringify(result, null, 4));
  }, // Callback
);

let request3 = new GitHubApiRequest(
  'https://api.github.com/repos/c/c', // Query
  {}, // Options
  (result) => {
    console.log(JSON.stringify(result, null, 4));
  }, // Callback
);

// CLIENTS

let client1 = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/7-queue-ko',
);

let client2 = new GitHubApiClient(
  process.env.GH_TOKEN_2,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/7-queue-ko',
);

let client3 = new GitHubApiClient(
  process.env.GH_TOKEN_3,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/7-queue-ko',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client1, client2, client3],
  100, // Maximum of 100 errors per request.
  5, // Maximum of 5 errors in total. NOTE: Intentionally lower than the maximum error threshold per request for testing purposes.
  './logs/7-queue-ko',
);

// PROCESS

let main = () => {
  queue.push(...[request1, request2, request3]);
  queue.start();
  setTimeout(() => {
    queue.stop();
  }, 10000);
};

main();
