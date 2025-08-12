module.exports = {
  '**/*.{ts,tsx,js,jsx}': ['eslint --fix', 'prettier --write'],
  '**/*.{json,md,mdx,css,html,yml,yaml,scss,less}': ['prettier --write']
}
