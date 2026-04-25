# PoolinGH Examples

## 📣 Description

<p>
  <img src="https://github.com/PoolinGH/poolingh/blob/main/img/icon.png" alt="PoolinGH" width="150px" style="float: left; margin-right: 10px;"/>
  <br/>
  PoolinGH is a lightweight, easy-to-use open-source library designed to accelerate and ensure efficient mining of the <a href="https://docs.github.com/en/rest/about-the-rest-api/about-the-rest-api?apiVersion=2022-11-28">GitHub Search API</a> while taking full advantage of its potential. It enables automatic pooling of multiple tokens, parallelizes queries, optimizes queues, regulates network and API usage while respecting GitHub's limits and best practices, manages error recovery or pruning in case of deadlocks, maximizes search coverage, and monitors the progress of the process.
</p>
<p>
This repository presents basic and advanced examples of how to use this library.
</p>
<p>
ℹ️ More information <a href="https://github.com/PoolinGH/poolingh/">PoolinGH (GitHub)</a>, and <a href="https://www.npmjs.com/package/poolingh">PoolinGH (npm)</a>. 
</p>

## 📝 How to cite?

```latex

%%% Cite the paper

@inproceedings{andre2026poolingh,
  title         = {PoolinGH: Fast, Efficient, and Robust GitHub Repository Mining},
  author        = {Andr{\'e}, Maxime and Raglianti, Marco and Serbout, Souhaila and Cleve, Anthony and Lanza, Michele},
  booktitle     = {Proceedings of the 23rd International Mining Software Repositories Conference (MSR 2026): Data and Tool Showcase Track},
  year          = {2026},
  organization  = {ACM Press},
  doi           = {https://doi.org/10.1145/3793302.3793321}
}

%%% Cite the software

@software{poolingh,
  author    = {Andr{\'e}, Maxime and Serbout, Souhaila and Raglianti, Marco},
  title     = {PoolinGH},
  month     = oct,
  year      = 2025,
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.17574293},
  url       = {https://doi.org/10.5281/zenodo.17574293}
}
```

## </> Examples

### [1) One client, one request](examples/1-one-client-one-request-ok.js)

```bash
 npm run example1
```

[Logs](logs/1-one-client-one-request-ok/logs.log)

---

### [2) One client, several requests](examples/2-one-client-several-requests-ok.js)

```bash
npm run example2
```

[Logs](logs/2-one-client-several-requests-ok/logs.log)

---

### [3) Several clients, several requests](examples/3-several-clients-several-requests-ok.js)

```bash
npm run example3
```

[Logs](logs/3-several-clients-several-requests-ok/logs.log)

---

### [4) One client, one failed request](examples/4-one-client-one-request-ko.js)

```bash
npm run example4
```

[Logs](logs/4-one-client-one-request-ko/logs.log)

---

### [5) Several clients, several failed requests](examples/5-several-clients-several-requests-ko.js)

```bash
npm run example5
```

[Logs](logs/5-several-clients-several-requests-ko/logs.log)

---

### [6) Several clients, failed and success requests](examples/6-several-clients-several-requests-ok-ko.js)

```bash
npm run example6
```

[Logs](logs/6-several-clients-several-requests-ok-ko/logs.log)

---

### [7) Fail of the queue](examples/7-queue-ko.js)

```bash
npm run example7
```

[Logs](logs/7-queue-ko/logs.log)

---

### [8) Delayed clients](examples/8-delayed-clients.js)

```bash
npm run example8
```

[Logs](logs/8-delayed-clients/logs.log)

---

### [9) Dynamic queue](examples/9-dynamic-queue.js)

```bash
npm run example9
```

[Logs](logs/9-dynamic-queue/logs.log)

---

### [10) Ranges](examples/10-ranges.js)

```bash
npm run example10
```

[Logs](logs/10-ranges/logs.log)

---

### [11) One client, plenty requests](examples/11-one-client-plenty-requests.js)

```bash
npm run example11
```

[Logs](logs/11-one-client-plenty-requests/logs.log)

---

### [12) Several clients, plenty requests](examples/12-several-clients-plenty-requests.js)

```bash
npm run example12
```

[Logs (parallel clients)](logs/12-several-clients-plenty-requests/logs-parallel-clients.log)
[Logs (delayed clients)](logs/12-several-clients-plenty-requests/logs-delayed-clients.log)
