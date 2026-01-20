#!/usr/bin/env python3
import re

# Ler arquivo
with open('/Users/renato/Documents/Developement/emitemax-site/components/PaymentModal.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Mudar label (já foi feito, mas garantir)
content = content.replace('Nome de Usuário (Login)', 'Nome de Usuário')

# 2. Adicionar funções de validação após formatCEP
validation_code = '''
  // Validação de campos obrigatórios por step
  const isStep1Valid = () => {
    return formData.name.trim() !== '' && 
           formData.username.trim() !== '' && 
           /^[a-zA-Z0-9_]{3,20}$/.test(formData.username)
  }

  const isStep2Valid = () => {
    const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
    return formData.cpfCnpj.replace(/\\D/g, '').length >= 11 &&
           formData.razaoSocial.trim() !== '' &&
           formData.email.trim() !== '' &&
           /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email) &&
           formData.phone.replace(/\\D/g, '').length === 11 &&
           formData.senha.trim() !== '' &&
           senhaRegex.test(formData.senha) &&
           formData.confirmarSenha.trim() !== '' &&
           formData.senha === formData.confirmarSenha
  }

  const isStep3Valid = () => {
    return formData.cep.replace(/\\D/g, '').length === 8 &&
           formData.street.trim() !== '' &&
           formData.number.trim() !== '' &&
           formData.neighborhood.trim() !== '' &&
           formData.city.trim() !== '' &&
           formData.state.trim() !== ''
  }

  const isCurrentStepValid = () => {
    if (step === 1) return isStep1Valid()
    if (step === 2) return isStep2Valid()
    if (step === 3) return isStep3Valid() && termsAccepted
    return true
  }
'''

# Encontrar e adicionar após formatCEP - padrão mais robusto
pattern = r'(  const formatCEP = \(value: string\) => \{[^\}]+\n  \})'
matches = re.findall(pattern, content, re.MULTILINE)

if matches:
    # Adicionar validações apenas se não existirem já
    if 'isCurrentStepValid' not in content:
        content = re.sub(pattern, r'\1' + validation_code, content, count=1)
        print("✅ Funções de validação adicionadas")
    else:
        print("⚠️  Funções de validação já existem")
else:
    print("❌ Não encontrou formatCEP")

# 3. Mudar botão Continuar para usar isCurrentStepValid
content = re.sub(
    r'disabled=\{step === 3 && !termsAccepted\}',
    r'disabled={!isCurrentStepValid()}',
    content
)
print("✅ Botão Continuar atualizado")

# Salvar
with open('/Users/renato/Documents/Developement/emitemax-site/components/PaymentModal.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("✅ Arquivo atualizado com sucesso!")
