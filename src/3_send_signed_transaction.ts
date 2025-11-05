var Tx     = require('ethereumjs-tx')

import * as dotenv from 'dotenv'
dotenv.config()

const { Web3: Web3Client } = require('web3')
const ropsten_rpcUrl = process.env.ROPSTEN_INFRA_API_RUL
console.log(ropsten_rpcUrl)
const web3Client = new Web3Client(ropsten_rpcUrl)

const account1 = '0xb59e5492d93edb0710400a20e94af1a14d3512d6' // Your account address 1
const account2 = '0xb59e5492d93edb0710400a20e94af1a14d3512d6' // Your account address 2

const PRIVATE_KEY_1 = process.env.PRIVATE_KEY_1 || ''
const PRIVATE_KEY_2 = process.env.PRIVATE_KEY_2 || ''
const privateKey1 = Buffer.from(PRIVATE_KEY_1, 'hex')
const privateKey2 = Buffer.from(PRIVATE_KEY_2, 'hex')

;(async () => {
  try {
    const txCount: number = await web3Client.eth.getTransactionCount(account1)

    // Build the transaction
    const txObject = {
      nonce:    web3Client.utils.toHex(txCount),
      to:       account2,
      value:    web3Client.utils.toHex(web3Client.utils.toWei('0.1', 'ether')),
      gasLimit: web3Client.utils.toHex(21000),
      gasPrice: web3Client.utils.toHex(web3Client.utils.toWei('10', 'gwei'))
    }

    // Sign the transaction
    const tx = new Tx(txObject)
    tx.sign(privateKey1)

    const serializedTx = tx.serialize()
    const raw = '0x' + serializedTx.toString('hex')

    // Broadcast the transaction
    web3Client.eth.sendSignedTransaction(raw, (err: unknown, txHash: string) => {
      if (err) {
        console.error('sendSignedTransaction failed:', err)
        return
      }
      console.log('txHash:', txHash)
      // Now go check etherscan to see the transaction!
    })
  } catch (error) {
    console.error('Failed to build or send transaction:', error)
  }
})()