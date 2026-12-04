# Repro for issue 11650

## Versions

firebase-tools: v15.38.1

## Steps to reproduce

1. Run `firebase emulators:start --only auth,firestore,storage --project demo-project`
2. Open a new terminal, run `node index.mjs`
```
$ node index.mjs 
WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.
-- uploading auth0|0000000000000000000000aa/file.txt
file:///PATH/issues/11650/index.mjs:46
  setTimeout(() => reject(new Error("--- upload timed out after 5s(reproduced \"upload never finishes\" report)")), 5000)
                          ^

Error: --- upload timed out after 5s(reproduced "upload never finishes" report)
    at Timeout._onTimeout (file:///PATH/issues/11650/index.mjs:46:27)
    at listOnTimeout (node:internal/timers:605:17)
    at process.processTimers (node:internal/timers:541:7)

Node.js v24.17.0
```

## Notes

Testing with PR https://github.com/firebase/firebase-tools/pull/11651
- Using the clone from `git clone https://github.com/pcbeingused33/firebase-tools.git -b fix/c9102-storage-firestore-path`

Running the cloned repo

```
node /Users/PATH_TO_GIT_CLONE/firebase-tools/lib/bin/firebase.js emulators:start --only auth,firestore,storage --project demo-project
```

Running `node index.mjs`

```
$ node index.mjs 
WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.
-- uploading auth0|0000000000000000000000aa/file.txt
--- upload complete
```