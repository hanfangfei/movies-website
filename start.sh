#!/bin/bash
export PATH="/usr/local/bin:$PATH"
cd "$(dirname "$0")"
npx next start -p 3000
