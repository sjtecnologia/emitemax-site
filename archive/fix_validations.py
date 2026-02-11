#!/usr/bin/env python3
with open('components/PaymentModal.tsx', 'r') as f:
    content = f.read()

# Substituir a seção problemática de isCurrentStepValid
import re

# Encontrar e substituir usando regex
pattern = r'  const isCurrentStepValid = \(\) => \{[^}]+if \(step === 3\)[^}]+\}(\s*\})?'

replacement = '''  const isCurrentStepValid = () => {
    if (step === 1) return isStep1Valid()
    if (step === 2) return isStep2Valid()
    if (step === 3) return isStep3Valid() && termsAccepted
    return true
  }'''

content = re.sub(pattern, replacement, content, flags=re.DOTALL)

with open('components/PaymentModal.tsx', 'w') as f:
    f.write(content)

print('✅ Arquivo corrigido!')
