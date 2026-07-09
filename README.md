# NOTES

Rename the .env.example to .env (It contains the API to the public Harry potter API)


# How to run

- yarn install
- yarn dev

# Run unit test and playwright

All unit test was utilizing vitest with react-testing-library (jsdom) while E2E testing using playwright. Apologize for the Playwright, I'm just learn to use it today, so it's kinda messy.

- yarn test
- cd ./playwright && yarn playwright test

# Folder structure

The component that spesific to the Pages or Feature are grouped together so It easier to maintain later on. The unit test also grouped. Here's the structure

src/
-- __mocks__ : store all mocks utilities
-- api : Grouping all API integration
  -- fetch : the normal fetch function per API
  -- query-hooks : the ready to use custom hooks to fetch data
-- assets : image, icon, etc.. (if any, I don't have one)
-- components : All shared components
-- hooks : custom hooks than can be shared
-- interface : shared interface, api contracts, and response structure
-- layout : page layout
-- pages : all pages (character list and character details)


Feels free to ask me if you have any question. Thank you and have a great day!