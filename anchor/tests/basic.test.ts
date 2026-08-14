import * as anchor from '@anchor-lang/core'
import { Program } from '@anchor-lang/core'
import { Voting } from '../target/types/voting'
import { startAnchor } from 'solana-bankrun'
import { BankrunProvider } from 'anchor-bankrun'
import { PublicKey } from '@solana/web3.js'

const IDL = require('../target/idl/voting.json')

const votingAddress = new PublicKey('E17Xfa96dsPs8PHphTs78KyQvkqQxHKvc5yUn8SwdFbi')

describe('voting', () => {
  it('Initialize Poll', async () => {
    const context = await startAnchor('', [{ name: 'voting', programId: votingAddress }], [])

    const provider = new BankrunProvider(context)

    const votingProgram = new Program<Voting>(IDL, provider)

    await votingProgram.methods
      .initializePoll(new anchor.BN(1), 'What is your favorite color?', new anchor.BN(0), new anchor.BN(1786718448))
      .rpc()
  })
})
