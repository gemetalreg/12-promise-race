"use strict";

async function race(promiseArr) {
  return new Promise((resolve, reject) => {
    for (const promise of promiseArr) {
      Promise.resolve(promise)
        .then((promise) => resolve(promise))
        .catch((promise) => reject(promise));
    }
  });
}
