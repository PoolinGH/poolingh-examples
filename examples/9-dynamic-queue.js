// IMPORTS

import dotenv from 'dotenv';
import { GitHubApiRequest, GitHubApiClient, GitHubApiQueue } from 'poolingh';

// CONFIG

dotenv.config();

// Purpose: retrieve the list of repositories in the star range and retreive data for each repository listed.

// CLIENTS

let client1 = new GitHubApiClient(
  process.env.GH_TOKEN_1,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/9-dynamic-queue',
);

let client2 = new GitHubApiClient(
  process.env.GH_TOKEN_2,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/9-dynamic-queue',
);

let client3 = new GitHubApiClient(
  process.env.GH_TOKEN_3,
  5, // At least 5 requests remaining before the pause.
  2000, // At least 200ms before resuming.
  './logs/9-dynamic-queue',
);

// QUEUE

let queue = new GitHubApiQueue(
  [client1, client2, client3],
  5, // Maximum of 5 errors per request.
  1000, // Maximum of 1,000 errors in total.
  './logs/9-dynamic-queue',
);

// REQUESTS

let request = new GitHubApiRequest(
  `https://api.github.com/search/repositories?q=stars:%3E=100000&per_page=100`, // Query 1
  {}, // Options 1
  (result) => {
    for (let i = 0; i < result.data.items.length; i++) {
      let repository = result.data.items[i];
      let subrequest = new GitHubApiRequest(
        `https://api.github.com/repos/${repository.full_name}`, // Query 2
        {}, // Options 2
        (subresult) => {
          console.log(`${JSON.stringify(subresult.data, null, 4)}`);
          if (i === 0) {
            queue.stop();
          }
        }, // Callback 2
      );
      queue.push(subrequest);
    }
  }, // Callback 1
);

// PROCESS

let main = () => {
  queue.push(request);
  queue.start();
};

main();
