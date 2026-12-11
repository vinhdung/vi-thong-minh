#!/bin/sh
cd "$(dirname "$0")" && cat src/*.js > app.js && node --check app.js && echo built
