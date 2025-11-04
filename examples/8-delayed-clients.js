// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// REQUESTS

// Purpose: retrieve the list of repositories in the star ranges with delayed clients.

let requests = [];
for (let index = 0; index < 20; index++) {
  requests.push(
    new GitHubApiRequest(
      `https://api.github.com/search/repositories?q=stars:${index * 50000}..${(index + 1) * 50000}`, // Query
      {}, // Options
      (result) => {
        console.log(`${JSON.stringify(result.data, null, 4)}`);
        if (index === 0) {
          queue.stop();
        }
      }, // Callback
    ),
  );
}

// CLIENTS

let client1 = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/8-delayed-clients',
);

let client2 = new GitHubApiClient(
  process.env.GH_TOKEN_2,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/8-delayed-clients',
);

let client3 = new GitHubApiClient(
  process.env.GH_TOKEN_3,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/8-delayed-clients',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client1, client2, client3],
  5, // Maximum of 5 errors per request.
  5, // Maximum of 5 errors in total.
  './logs/8-delayed-clients',
);

// PROCESS

let main = () => {
  queue.push(...requests);
  queue.start();
  for (let i = 1; i < queue.getClients().length; i++) {
    queue.getClients()[i].pause(Date.now() + 1000 * 2 * i);
  }
};

main();
