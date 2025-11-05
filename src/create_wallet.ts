const { Web3: EthWeb3 } = require('web3')
const fs = require('fs')
const path = require('path')

const web3Client = new EthWeb3()

const password: string | undefined = process.env.WALLET_PASSWORD

const account = web3Client.eth.accounts.create()

console.log('Address:', account.address)
console.log('Private Key:', account.privateKey)

if (password) {
  try {
    const keystore = web3Client.eth.accounts.encrypt(account.privateKey, password)
    const filename = `wallet-${account.address}.json`
    const outPath = path.join(process.cwd(), filename)
    fs.writeFileSync(outPath, JSON.stringify(keystore, null, 2), { encoding: 'utf-8', flag: 'w' })
    console.log('Keystore saved to:', outPath)
  } catch (err) {
    console.error('Failed to create or save keystore:', err)
    process.exitCode = 1
  }
} else {
  console.log('Tip: set WALLET_PASSWORD to also output an encrypted keystore JSON file.')
}

export {}

