#!/usr/bin/env node
const fs = require('fs')
const path = require('path')

console.log('🔄 Atualizando IDs dos planos no site...\n')

// Ler o arquivo de planos
const precosPath = path.join(__dirname, '../app/precos/page.tsx')
let content = fs.readFileSync(precosPath, 'utf8')

console.log('📋 Cole os IDs dos planos criados:')
console.log('   (Pressione Enter após cada ID)\n')

const readline = require('readline')
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const planos = [
  { nome: 'Plano Básico', key: 'plano-basico' },
  { nome: 'Plano Intermediário', key: 'plano-intermediario' },
  { nome: 'Plano Profissional', key: 'plano-profissional' },
  { nome: 'Plano Empresarial', key: 'plano-empresarial' },
  { nome: 'Plano Ilimitado', key: 'plano-ilimitado' }
]

let currentIndex = 0
const ids = {}

const askForId = () => {
  if (currentIndex < planos.length) {
    rl.question(`${planos[currentIndex].nome} ID: `, (id) => {
      ids[planos[currentIndex].key] = id.trim()
      currentIndex++
      askForId()
    })
  } else {
    rl.close()
    updateFile()
  }
}

const updateFile = () => {
  console.log('\n📝 Atualizando arquivo...\n')

  // Atualizar cada plano
  Object.keys(ids).forEach(key => {
    const id = ids[key]
    
    // Atualizar pagbankId
    const regexId = new RegExp(`(id: '${key}',\\s+pagbankId: ')([^']+)(')`, 'g')
    content = content.replace(regexId, `$1${id}$3`)
    
    // Atualizar pagbankUrl
    const regexUrl = new RegExp(`(pagbankUrl: 'https://sandbox\\.pagseguro\\.uol\\.com\\.br/checkout/subscription/plan/)([^']+)(')`, 'g')
    content = content.replace(regexUrl, `$1${id}$3`)
  })

  // Salvar arquivo
  fs.writeFileSync(precosPath, content, 'utf8')

  console.log('✅ Arquivo atualizado com sucesso!\n')
  console.log('📋 IDs configurados:')
  Object.keys(ids).forEach(key => {
    console.log(`   ${key}: ${ids[key]}`)
  })
  console.log('\n🚀 Reinicie o servidor: npm run dev')
}

askForId()
