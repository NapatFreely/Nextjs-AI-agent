#!/bin/bash
BRANCH_NAME=$(git rev-parse --abbrev-ref HEAD)
REGEXP="^(feature|fix|docs|style|refactor|test|chore)/.+$"

if [[ ! $BRANCH_NAME =~ $REGEXP ]] && [[ $BRANCH_NAME != "main" ]] && [[ $BRANCH_NAME != "master" ]]; then
  echo "Error: Branch name does not match format [type]/[description]"
  echo "Example: feature/login-page"
  echo "Allowed types: feature, fix, docs, style, refactor, test, chore"
  exit 1
fi
