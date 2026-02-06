---
name: setup nextjs
description: Create new nextjs project and setup structure following my guidelines
---

# Setup Nextjs Project

- named: nextjs-lab
- Create a new Next.js project using TypeScript, requiring a minimum Node.js version of 20.19.x.
  - using nvm to manage node version 20.19.xx (not install new version)
- There are 3 enviroments (local, development, production)
- .env
  - local
  - development
  - production

## package.json

- axios
- zod
- storybook
- eslint
- husky
- vitest
- prettier
- dayjs
- react-query

## .env

- BASE_URL=

## Structure

- src
  - app
  - components
    - Including base components
  - config
  - i18n
  - lib
  - features
    - [feature_name]
      - components
      - pages
      - services
      - types
      - hooks
  - styles
  - types
  - utils

## Localization

- i18n

## Git hooks

- format commit message
  - [feat, fix, docs, style, refactor, test, chore]: [description]
- format branch
  - [feature, fix, docs, style, refactor, test, chore]/[description]
