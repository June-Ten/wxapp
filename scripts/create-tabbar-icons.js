const fs = require('fs')
const path = require('path')

const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
)
const root = path.join(__dirname, '../src/static')
const tabbarDir = path.join(root, 'tabbar')
fs.mkdirSync(tabbarDir, { recursive: true })
;['home', 'home_active', 'category', 'category_active', 'profile', 'profile_active'].forEach((name) => {
  fs.writeFileSync(path.join(tabbarDir, `${name}.png`), png)
})
fs.writeFileSync(path.join(root, 'logo.png'), png)
console.log('tabbar icons created')
