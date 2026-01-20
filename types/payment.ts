// Tipos para integração com Mercado Pago
// Documentação: https://www.mercadopago.com.br/developers/pt/reference

export interface PaymentCustomer {
  name: string
  email: string
  cpfCnpj: string
  phone: string
  address: {
    zip_code: string
    street_name: string
    street_number: string
    neighborhood: string
    city: string
    federal_unit: string
  }
}

export interface CheckoutFormData {
  // Dados do cliente
  name: string
  email: string
  cpfCnpj: string
  phone: string
  
  // Dados empresariais (novos)
  razaoSocial: string
  nomeFantasia?: string
  username: string
  senha: string
  confirmarSenha: string
  
  // Dados do endereço
  cep: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  
  // Dados do cartão (Opicionais para Checkout Redirect)
  cardNumber?: string
  cardName?: string
  cardExpMonth?: string
  cardExpYear?: string
  cardCvv?: string
  
  // Plano selecionado
  planId: string
}

export interface PlanoInfo {
  id: string
  mercadopagoId: string // ID do plano no Mercado Pago (Preapproval Plan ID)
  mercadopagoUrl?: string // Init Point para checkout direto
  nome: string
  preco: number
  periodo: string
  descricao: string
  limite: string
  usuarios: string
  empresas: string
  recursos: string[]
  popular: boolean
}

// Interface de compatibilidade para arquivos antigos que ainda importam isso
export interface PagBankSubscriptionRequest {
  [key: string]: any;
}
