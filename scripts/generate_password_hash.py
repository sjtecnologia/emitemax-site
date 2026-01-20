#!/usr/bin/env python3
import sys
from werkzeug.security import generate_password_hash

if len(sys.argv) != 2:
    print("Uso: python generate_password_hash.py SENHA", file=sys.stderr)
    sys.exit(1)

senha = sys.argv[1]
hash_result = generate_password_hash(senha, method='scrypt')
print(hash_result, end='')
