Tool used: ChatGPT
Date December 17 2026
Purpose: to fix error message when committing: /usr/bin/env 'bash` No such file or directory:
Outcome: Husky wasn't installed, so did that and problem was resolved:
npm.cmd install --save-dev husky
npx.cmd husky init
