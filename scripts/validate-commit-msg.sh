#!/bin/bash
COMMIT_MSG_FILE=$1
COMMIT_MSG=$(cat "$COMMIT_MSG_FILE")
REGEXP="^\[(feat|fix|docs|style|refactor|test|chore)\]: .+$"

if [[ ! $COMMIT_MSG =~ $REGEXP ]]; then
  echo "Error: Commit message does not match format [type]: [description]"
  echo "Example: [feat]: add new login page"
  echo "Allowed types: feat, fix, docs, style, refactor, test, chore"
  exit 1
fi
