const secret = process.env.JWT_SECRET;

// HS256 precisa de pelo menos 32 bytes; o gateway recusa chaves menores.
if (!secret || Buffer.byteLength(secret) < 32) {
  throw new Error(
    'JWT_SECRET ausente ou curto demais (minimo de 32 bytes). Gere um com: openssl rand -hex 32'
  );
}

if (secret === 'default_secret_key_change_in_production') {
  throw new Error('JWT_SECRET ainda e o valor de exemplo antigo. Gere um novo.');
}

export const JWT_SECRET: string = secret;
