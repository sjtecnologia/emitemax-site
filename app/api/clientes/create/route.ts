import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { scryptSync, randomBytes } from 'crypto'


// Função para gerar hash compatível com Werkzeug scrypt (Python/Flask)
// Formato: scrypt:32768:8:1$salt$hash
// Parâmetros idênticos ao Werkzeug: N=32768, r=8, p=1, dklen=64 (padrão do hashlib.scrypt)
function generateScryptHash(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const n = 32768 // igual ao Werkzeug (2^15)
  const r = 8     // block size
  const p = 1     // parallelization
  const keylen = 64 // igual ao dklen padrão do hashlib.scrypt (64 bytes = 128 hex chars)
  const maxmem = 128 * n * r * 2 // garantir memória suficiente

  const derivedKey = scryptSync(password, salt, keylen, { N: n, r, p, maxmem })
  const hash = derivedKey.toString('hex')

  return `scrypt:${n}:${r}:${p}$${salt}$${hash}`
}
export async function POST(request: NextRequest) {
  const client = await pool.connect()
  
  try {
    const body = await request.json()
    
    const {
      cnpj,
      razaoSocial,
      nomeFantasia,
      email,
      telefone,
      nomeResponsavel,
      username,
      senha,
      endereco,
      plano,
    } = body

    // Validações básicas
    if (!cnpj || !razaoSocial || !email || !nomeResponsavel || !username || !senha) {
      return NextResponse.json(
        { error: 'Dados obrigatórios faltando' },
        { status: 400 }
      )
    }


    // Validar formato do username
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/
    if (!usernameRegex.test(username)) {
      return NextResponse.json(
        { error: 'Username inválido. Use 3-20 caracteres (letras, números e _)' },
        { status: 400 }
      )
    }
    // Verificar se CNPJ já existe
    const checkCnpj = await client.query(
      'SELECT cliente_id FROM clientes WHERE cnpj = $1',
      [cnpj.replace(/\D/g, '')]
    )

    if (checkCnpj.rows.length > 0) {
      return NextResponse.json(
        { error: 'CNPJ já cadastrado' },
        { status: 409 }
      )
    }

    // Verificar se email já existe
    const checkEmail = await client.query(
      'SELECT cliente_id FROM clientes WHERE email_contato = $1',
      [email]
    )

    if (checkEmail.rows.length > 0) {
      return NextResponse.json(
        { error: 'Email já cadastrado' },
        { status: 409 }
      )
    }

    // Verificar se username já existe na tabela users
    const checkUsername = await client.query(
      'SELECT id FROM users WHERE username = $1',
      [username]
    )

    if (checkUsername.rows.length > 0) {
      return NextResponse.json(
        { error: 'Nome de usuário já está em uso' },
        { status: 409 }
      )
    }

    // Hash da senha usando scrypt (compatível com Werkzeug/Flask)
    const senhaHash = generateScryptHash(senha)

    // Inserir cliente
    const insertQuery = `
      INSERT INTO clientes (
        cnpj,
        razao_social,
        nome_fantasia,
        email_contato,
        telefone_contato,
        logradouro,
        numero,
        complemento,
        bairro,
        cep,
        codigo_municipio,
        nome_municipio,
        uf,
        ativo,
        data_cadastro,
        data_atualizacao,
        ambiente,
        regime_tributario_id
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW(), NOW(), 1, 1
      ) RETURNING cliente_id, cnpj, razao_social, nome_fantasia, email_contato
    `

    const values = [
      cnpj.replace(/\D/g, ''),
      razaoSocial,
      nomeFantasia || null,
      email,
      telefone?.replace(/\D/g, '') || null,
      endereco?.logradouro || null,
      endereco?.numero || null,
      endereco?.complemento || null,
      endereco?.bairro || null,
      endereco?.cep?.replace(/\D/g, '') || null,
      endereco?.codigoMunicipio || null,
      endereco?.nomeMunicipio || null,
      endereco?.uf || null,
      true, // ativo
    ]

    const result = await client.query(insertQuery, values)
    const clienteData = result.rows[0]

    // Criar usuário vinculado ao cliente (tabela users)
    const userResult = await client.query(`
      INSERT INTO users (
        username,
        email,
        password_hash,
        _is_active,
        created_at,
        updated_at
      ) VALUES (
        $1, $2, $3, true, NOW(), NOW()
      )
      RETURNING id
    `, [username, email, senhaHash])

    const userId = userResult.rows[0].id

    // Buscar role_id do admin
    const adminRole = await client.query(`SELECT id FROM roles WHERE name = 'Admin'`)
    if (adminRole.rows.length === 0) {
      throw new Error("Role Admin não encontrada")
    }
    const adminRoleId = adminRole.rows[0].id

    // Relacionar usuário com role admin (tabela user_roles)
    await client.query(`
      INSERT INTO user_roles (user_id, role_id)
      VALUES ($1, $2)
    `, [userId, adminRoleId])

    // Relacionar usuário com o cliente criado (tabela user_clients)
    await client.query(`
      INSERT INTO user_clients (user_id, client_id)
      VALUES ($1, $2)
    `, [userId, clienteData.cliente_id])

    // Vincular cliente ao plano em assinaturas_cliente
    if (plano?.nome) {
      try {
        const planoResult = await client.query(
          `SELECT plano_id FROM planos_nfe WHERE LOWER(nome) ILIKE LOWER($1) AND ativo = true LIMIT 1`,
          [`%${plano.nome}%`]
        )

        if (planoResult.rows.length > 0) {
          const planoId = planoResult.rows[0].plano_id
          const hoje = new Date().toISOString().split('T')[0]
          const diaVencimento = new Date().getDate()

          await client.query(`
            INSERT INTO assinaturas_cliente (
              cliente_id, plano_id, data_inicio, status, dia_vencimento,
              nfes_consumidas, created_at, updated_at
            ) VALUES ($1, $2, $3, 'ATIVA', $4, 0, NOW(), NOW())
          `, [clienteData.cliente_id, planoId, hoje, diaVencimento])

          console.log(`✅ Assinatura criada: cliente ${clienteData.cliente_id} → plano ${planoId} (${plano.nome})`)
        } else {
          console.warn(`⚠️ Plano não encontrado em planos_nfe para: "${plano.nome}"`)
        }
      } catch (assinaturaError: any) {
        // Não bloqueia o cadastro se a assinatura falhar — loga para investigação
        console.error('⚠️ Erro ao criar assinatura (cadastro concluído):', assinaturaError.message)
      }
    }

    console.log('=== CLIENTE CADASTRADO COM SUCESSO ===')
    console.log(`Cliente ID: ${clienteData.cliente_id}`)
    console.log(`CNPJ: ${clienteData.cnpj}`)
    console.log(`Razão Social: ${clienteData.razao_social}`)
    console.log(`Email: ${clienteData.email_contato}`)
    console.log(`Responsável: ${nomeResponsavel}`)
    console.log(`Username: ${username}`)
    console.log('=======================================')

    return NextResponse.json({
      success: true,
      message: 'Cliente cadastrado com sucesso',
      clienteId: clienteData.cliente_id,
      cnpj: clienteData.cnpj,
      razaoSocial: clienteData.razao_social,
      email: clienteData.email_contato,
    })

  } catch (error: any) {
    console.error('❌ Erro ao cadastrar cliente:', error)
    return NextResponse.json(
      { 
        error: 'Erro ao cadastrar cliente',
        details: error.message 
      },
      { status: 500 }
    )
  } finally {
    client.release()
  }
}
