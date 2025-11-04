// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// REQUESTS

// Purpose: retrieve some data from the Linux repository and from unknown repositories with several clients.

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
    console.log(JSON.stringify(result.data, null, 4));
  }, // Callback
);

let request4 = new GitHubApiRequest(
  'https://api.github.com/repos/torvalds/linux', // Query
  {}, // Options
  (result) => {
    console.log(JSON.stringify(result.data, null, 4));
  }, // Callback
);

let request5 = new GitHubApiRequest(
  'https://api.github.com/repos/torvalds/linux/commits', // Query
  {}, // Optioons
  (result) => {
    console.log(JSON.stringify(result.data, null, 4));
  }, // Callback
);

// CLIENTS

let client1 = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/6-several-clients-several-requests-ok-ko',
);

let client2 = new GitHubApiClient(
  process.env.GH_TOKEN_2,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/6-several-clients-several-requests-ok-ko',
);

let client3 = new GitHubApiClient(
  process.env.GH_TOKEN_3,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/6-several-clients-several-requests-ok-ko',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client1, client2, client3],
  5, // Maximum of 5 errors per request.
  100, // Maximum of 100 errors in total.
  './logs/6-several-clients-several-requests-ok-ko',
);

// PROCESS

let main = () => {
  queue.push(...[request1, request2, request3, request4, request5]);
  queue.start();
  setTimeout(() => {
    queue.stop();
  }, 10000);
};

main();
